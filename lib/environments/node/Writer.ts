/**
 * Copyright (c) Metwas
 *
 * This program is free software; you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation; version 2 of the License.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program; if not, write to the Free Software
 * Foundation, Inc., 51 Franklin Street, Fifth Floor, Boston, MA 02110-1301 USA.
 */

/**_-_-_-_-_-_-_-_-_-_-_-_-_- Imports  _-_-_-_-_-_-_-_-_-_-_-_-_-*/

import {
       DEFAULT_MIN_BUFFER_LENGTH,
       DEFAULT_MAX_BUFFER_WRITE,
       DEFAULT_HIGH_WATERMARK,
} from "../../global/writer";

import { FileWriteMode, type WriterOptions } from "../../types/WriterOptions";
import { openSync, closeSync, write, ftruncateSync } from "node:fs";
import type { BufferedDestination } from "../../core/Destination";
import { sleep } from "../../tools/tasks";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * NodeJS file buffered writer.
 *
 * @public
 */
export class Writer implements BufferedDestination {
       /**
        * @public
        * @param {WriterOptions} options
        */
       public constructor(options?: WriterOptions) {
              if (typeof options?.$ === "string") {
                     this.$ = openSync(
                            options?.$ as string,
                            options?.mode === FileWriteMode.WRITE ? "w" : "a",
                     );

                     if (this.$ === -1) {
                            throw new Error("Error opening file: " + options.$);
                     }
              } else {
                     this.$ =
                            typeof options?.$ === "number"
                                   ? options.$
                                   : process.stdout.fd;
              }

              this._isTTY =
                     this.$ === process.stdout.fd ||
                     this.$ === process.stderr.fd;

              if (options?.periodicFlush) {
                     this._ftimer = setInterval(() => {
                            this.flush();
                     }, options.periodicFlush);

                     this._ftimer.unref();
              }
       }

       /**
        * Nodes file pointer.
        *
        * @private
        * @type {Number}
        */
       private $: number;

       /**
        * Writing state.
        *
        * @private
        * @type {Boolean}
        */
       private _writing: boolean = false;

       /**
        * Tracking flag to idenitfy if output @see $ is standard tty
        *
        * @private
        * @type {Boolean}
        */
       private _isTTY!: boolean;

       /**
        * Pending buffer - which acts as a double buffer for the @see this._wbf.
        *
        * @private
        * @type {Array<string>}
        */
       private _pbf: Array<string> = [];

       /**
        * Active writing buffer
        *
        * @private
        * @type {String}
        */
       private _wbf: string = "";

       /**
        * Autoflush interval timer reference.
        *
        * @private
        * @type {Timer}
        */
       private _ftimer?: Timer;

       /**
        * Default min buffered length in bytes before flush.
        *
        * @private
        * @type {Number}
        */
       private _mlength: number = DEFAULT_MIN_BUFFER_LENGTH;

       /**
        * Default max write per chunk length in bytes.
        *
        * @private
        * @type {Number}
        */
       private _mwrite: number = DEFAULT_MAX_BUFFER_WRITE;

       /**
        * Default writer watermark.
        *
        * @private
        * @type {Number}
        */
       private _hwm: number = DEFAULT_HIGH_WATERMARK;

       /**
        * Current in buffer/queued length - Also used to track backpressure.
        *
        * @private
        * @type {Number}
        */
       private _lenth: number = 0;

       /**
        * Writes the given data to the pending buffer and ultimately the destination.
        *
        * @public
        * @param {String} data
        * @returns {Boolean} True if backpressure needs to be applied
        */
       public write(data: string): boolean {
              this._lenth += data.length;
              const buffer: Array<string> = this._pbf;

              // Append to the last chunk if it still fits.
              if (
                     buffer.length === 0 ||
                     buffer[buffer.length - 1]!.length + data.length >
                            this._mwrite
              ) {
                     buffer.push(data);
              } else {
                     buffer[buffer.length - 1] += data;
              }

              if (!this._writing && this._lenth >= this._mlength) {
                     this._write();
              }

              return this._lenth < this._hwm;
       }

       /**
        * Clears all logs at the destination outputs
        *
        * @public
        */
       public clear(): void {
              if (this._isTTY) {
                     this.write("\x1b[2J\x1b[H");
              } else {
                     ftruncateSync(this.$, 0);
              }
       }

       /**
        * Explicitly flush pending data.
        *
        * @public
        */
       public flush(): void {
              if (!this._writing && this._pbf.length) {
                     this._write();
              }
       }

       /**
        * Wait until everything has been written.
        *
        * @public
        * @returns {Promise<void>}
        */
       async flushAsync(): Promise<void> {
              this.flush();

              while (this._writing || this._pbf.length > 0) {
                     await sleep(0);
              }
       }

       /**
        * Close the writer after flushing.
        *
        * @public
        * @returns {Promise<void>}
        */
       async end(): Promise<void> {
              if (this._ftimer) {
                     clearInterval(this._ftimer);
              }

              await this.flushAsync();
              closeSync(this.$);
       }

       /**
        * Detaches the @see FileSink Writer - allowing current process to exit while the stream is open.
        *
        * @public
        */
       public unref(): void {}

       /**
        * Moves one pending chunk into the active @see this._pbf buffer.
        *
        * @private
        */
       private _write(): void {
              if (this._writing || this._pbf.length === 0) {
                     return void 0;
              }

              this._writing = true;
              this._wbf = this._pbf.shift()!;

              this._push();
       }

       /**
        * Pushes the active @see this._pbf buffer out to the destination.
        *
        * @private
        */
       private _push(): void {
              if (!this._wbf.length) {
                     this._finish();
                     return void 0;
              }

              write(
                     this.$,
                     this._wbf,
                     (error: ErrnoException | null, written: number): void => {
                            if (error) {
                                   this._writing = false;
                                   return void 0;
                            }

                            this._remain(written);
                     },
              );
       }

       /**
        * Handles the remaining @see this._pbf buffer when the @see this._writer has not written all bytes out.
        *
        * @private
        * @param {Number} length
        */
       private _remain(length: number): void {
              this._wbf = this._wbf.slice(length);
              this._lenth -= length;

              if (this._wbf.length > 0) {
                     this._push();
                     return void 0;
              }

              this._finish();
       }

       /**
        * Checks for remaining pending buffers to be sent out and resets internal buffers and states.
        *
        * @private
        */
       private _finish(): void {
              if (this._pbf.length) {
                     this._wbf = this._pbf.shift()!;
                     this._push();

                     return void 0;
              }

              this._writing = false;
              this._wbf = "";
       }
}
