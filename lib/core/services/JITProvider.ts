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

import type { LogCompileProvider } from "./LogCompileProvider";
import type { Destination } from "../Destination";
import type { LogLevel, Theme } from "@/types";
import type { Logger } from "../Logger";
import type { Pipe } from "../Pipe";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * Just-in-time log compile provider
 *
 * @public
 */
export class JITProvider implements LogCompileProvider {
       /**
        * @public
        * @param {Logger} logger
        */
       public constructor(public readonly logger: Logger) {}

       /**
        * Compiles all @see Pipe interfaces attached to the @see Logger.
        * This includes compiling each log level and themes to the respected JIT function
        * This avoids runtime lookups, speeding logging output dramatically.
        *
        * @public
        */
       public compile(): void {
              const pipes: Array<Pipe> = this.logger.pipes();
              const length: number = pipes?.length ?? 0;
              let index: number = 0;

              const globalLevel: LogLevel = this.logger.level() ?? 0xff;

              for (; index < length; ++index) {
                     const pipe: Pipe | undefined = pipes[index];

                     if (!pipe) {
                            continue;
                     }

                     const destination: Destination = pipe.destination;
                     const theme: Theme | undefined = pipe.theme;
                     const level: LogLevel = pipe.level;
              }
       }
}
