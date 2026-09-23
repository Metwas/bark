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

import type { BufferedDestination } from "../../core/Destination";
import type { WriterOptions } from "../../types/WriterOptions";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * Bun file buffered writer.
 *
 * @public
 */
export class Writer implements BufferedDestination {
       /**
        * @public
        * @param {WriterOptions} options
        */
       public constructor(options: WriterOptions) {
              this._fd = options.$ ?? process.stdout.fd;
              this.$ = Bun.file(this._fd as string);

              this._isTTY =
                     this._fd === process.stdout.fd ||
                     this._fd === process.stderr.fd;

              this._writer = this.$.writer({
                     highWaterMark: options.highWaterMark,
              });

              if (options?.periodicFlush) {
                     this._ftimer = setInterval(() => {
                            this.flush();
                     }, options.periodicFlush);

                     this._ftimer.unref();
              }
       }

       /**
        * Buns native file writer interface.
        *
        * @private
        * @type {Bun.FileSink}
        */
       private _writer: Bun.FileSink;

       /**
        * Tracking flag to idenitfy if output @see $ is standard tty
        *
        * @private
        * @type {Boolean}
        */
       private _isTTY!: boolean;

       /**
        * File descriptor or path reference
        *
        * @private
        * @type {String | Number}
        */
       private _fd!: string | number;

       /**
        * Buns native file pointer & interface.
        *
        * @private
        * @type {Bun.BunFile}
        */
       private $: Bun.BunFile;

       /**
        * Writing state.
        *
        * @private
        * @type {Boolean}
        */
       private _writing: boolean = false;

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
                     // @TODO for native bun truncate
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
                     await Bun.sleep(0);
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
              this._writer.end();
       }

       /**
        * Detaches the @see FileSink Writer - allowing current process to exit while the stream is open.
        *
        * @public
        */
       public unref(): void {
              this._writer.unref();
       }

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

              const written: number | Promise<number> = this._writer.write(
                     this._wbf,
              );

              if (typeof (written as any).then === "function") {
                     (written as Promise<number>)
                            .then(this._remain)
                            .catch(() => {
                                   this._writing = false;
                            });
              } else {
                     return this._remain(written as number);
              }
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
              while (this._pbf.length > 0) {
                     this._wbf = this._pbf.shift()!;

                     const written: number | Promise<number> =
                            this._writer.write(this._wbf);

                     if (typeof (written as any).then === "function") {
                            (written as Promise<number>)
                                   .then(this._remain)
                                   .catch(() => {
                                          this._writing = false;
                                   });

                            return void 0;
                     }

                     this._wbf = this._wbf.slice(written as number);
                     this._lenth -= written as number;

                     if (this._wbf.length > 0) {
                            this._push();
                            return;
                     }
              }

              this._writing = false;
              this._wbf = "";
       }
}
