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

import type { LogOptions } from "@/types/LogOptions";
import type { Pipe } from "@/interfaces/Pipe";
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

              this._compileInfo();
       }

       private _pipes: Array<Pipe>;

       /**
        * Compiled 'info' writer function
        *
        * @private
        * @type {Function}
        */
       private _cif: Function = new Function("data", "");

       info(log: string): void {
              this._cif(log);

              // const pipes: Array<Pipe> = this._pipes;
              // const length: number = pipes.length;
              // let index: number = 0;

              // for (; index < length; ++index) {
              //        const pipe: Pipe | undefined = pipes[index];
              //        const level: LogLevel = (pipe as Pipe).level;

              //        if (level & LogLevel.INFO) {
              //               (pipe as Pipe).destination.write(log);
              //        }
              // }
       }

       warn(log: string): void {}

       verbose(log: string): void {}
       error(log: string): void {}
       debug(log: string): void {}

       private _compileInfo(): void {
              const body = this._pipes
                     .filter((pipe) => pipe.level & LogLevel.INFO)
                     .map((_, i) => `destinations[${i}].write(message);`)
                     .join("\n");

              const destinations = this._pipes
                     .filter((pipe) => pipe.level & LogLevel.INFO)
                     .map((pipe) => pipe.destination);

              const fn = new Function("message", "destinations", body);

              this._cif = (message: string) => fn(message, destinations);
       }
}
