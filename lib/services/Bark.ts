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
       }

       private _pipes: Array<Pipe>;

       info(log: string): void {
              const pipes: Array<Pipe> = this._pipes;
              const length: number = pipes.length;
              let index: number = 0;

              for (; index < length; ++index) {
                     const pipe: Pipe | undefined = pipes[index];
                     const level: LogLevel = (pipe as Pipe).level;

                     if (level & LogLevel.INFO) {
                            (pipe as Pipe).destination.write(log);
                     }
              }
       }

       warn(log: string): void {
              const pipes: Array<Pipe> = this._pipes;
              const length: number = pipes.length;
              let index: number = 0;

              for (; index < length; ++index) {
                     const pipe: Pipe | undefined = pipes[index];
                     const level: LogLevel = (pipe as Pipe).level;

                     if (level & LogLevel.WARN) {
                            (pipe as Pipe).destination.write(log);
                     }
              }
       }

       verbose(log: string): void {}
       error(log: string): void {}
       debug(log: string): void {}
}
