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

import type { Destination } from "@/interfaces/Destination";
import type { LogOptions } from "@/types/LogOptions";
import type { Pipe } from "@/interfaces/Pipe";
import type { Theme } from "@/types/Theme";
import { LogLevel } from "@/types";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * @public
 */
export class Bark {
       /**
        * @public
        * @param {LogOptions} options
        */
       public constructor(options?: LogOptions) {
              if (options?.pipes) {
                     const pipes: Array<Pipe> = Array.isArray(options.pipes)
                            ? options.pipes
                            : [options.pipes];

                     const length: number = pipes.length;
                     let index: number = length - 1;

                     for (; index >= 0; --index) {
                            // remove from array if not valid
                            const pipe: Pipe | undefined = pipes[index];

                            if (!pipe || !pipe.destination) {
                                   pipes.splice(index, 1);
                            }
                     }

                     this._pipes = pipes;
              } else {
                     this._pipes = [];
              }

              this._compile();
       }

       private _pipes: Array<Pipe>;

       /**
        * Compiled 'info' writer function
        *
        * @private
        * @type {Function}
        */
       private _cif!: Function;

       /**
        * Compiled 'warn' writer function
        *
        * @private
        * @type {Function}
        */
       private _cwf!: Function;

       /**
        * Compiled 'error' writer function
        *
        * @private
        * @type {Function}
        */
       private _cef!: Function;

       /**
        * Compiled 'verbose' writer function
        *
        * @private
        * @type {Function}
        */
       private _cvf!: Function;

       /**
        * Compiled 'debug' writer function
        *
        * @private
        * @type {Function}
        */
       private _cdf!: Function;

       public info(log: string): void {
              this._cif(log);
       }

       public warn(log: string): void {
              this._cwf(log);
       }

       public verbose(log: string): void {
              this._cvf(log);
       }

       public error(log: string): void {
              this._cef(log);
       }

       public debug(log: string): void {
              this._cdf(log);
       }

       private _compile(): void {
              const pipes: Array<Pipe> = this._pipes;
              const length: number = pipes.length;
              let index: number = 0;

              const idest: Array<Destination> = [];
              let info: string = "";
              let ic: number = 0;

              const edest: Array<Destination> = [];
              let error: string = "";
              let ec: number = 0;

              const wdest: Array<Destination> = [];
              let warn: string = "";
              let wc: number = 0;

              const ddest: Array<Destination> = [];
              let debug: string = "";
              let dc: number = 0;

              const vdest: Array<Destination> = [];
              let verbose: string = "";
              let vc: number = 0;

              for (; index < length; ++index) {
                     const pipe: Pipe = pipes[index]!;

                     const destination: Destination = pipe.destination;
                     const theme: Theme | undefined = pipe.theme;
                     const level: LogLevel = pipe.level;

                     if (level & LogLevel.INFO) {
                            idest.push(destination);
                            info += `this[${ic++}].write(message); `;
                     }

                     if (level & LogLevel.WARN) {
                            wdest.push(destination);
                            warn += `this[${wc++}].write(message); `;
                     }

                     if (level & LogLevel.ERROR) {
                            edest.push(destination);
                            error += `this[${ec++}].write(message); `;
                     }

                     if (level & LogLevel.VERBOSE) {
                            vdest.push(destination);
                            verbose += `this[${vc++}].write(message); `;
                     }

                     if (level & LogLevel.DEBUG) {
                            ddest.push(destination);
                            debug += `this[${dc++}].write(message); `;
                     }
              }

              this.info = new Function("message", info).bind(idest);
              this.warn = new Function("message", warn).bind(wdest);
              this.error = new Function("message", error).bind(edest);
              this.debug = new Function("message", debug).bind(ddest);
              this.verbose = new Function("message", verbose).bind(vdest);
       }
}
