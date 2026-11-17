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
import type { StyleResolver } from "./StyleResolver";
import { CORE_TOKENS } from "../../global/controls";
import type { Destination } from "../Destination";
import type { ArgFunction } from "../../exports";
import { LogLevel } from "../../types/LogLevel";
import type { Logger } from "../Logger";
import { Document } from "../Document";
import type { Theme } from "../Theme";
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
              const l: number = pipes?.length ?? 0;
              let i: number = 0;

              const globalLevel: LogLevel = this.logger.level() ?? 0xff;
              const self: this = this;

              const binder: Record<string, Destination> = {};

              const _ = function (pipe: Pipe, level: LogLevel): ArgFunction {
                     const resolver: StyleResolver | undefined =
                            pipe.styleResolver;

                     const destination: Destination = pipe.destination;
                     const theme: Theme | undefined = pipe.theme;
                     const document: Document = new Document();

                     let line: string | undefined = theme
                            ? resolver?.theme(theme, {
                                     level: LogLevel[level],
                                     tag: self.logger.tag(),
                                     tokens: CORE_TOKENS,
                                     document: document,
                              })
                            : void 0;

                     if (line) {
                            const key: string = "d" + i;

                            if (line.indexOf("+") === 0) {
                                   line = line.substring(1);
                            }

                            document.bind(key, destination);
                            console.log(`${key}.write(${line});`);
                            document.write(`${key}.write(${line});`);
                     }

                     return document.compile();
              };

              for (; i < l; ++i) {
                     const pipe: Pipe | undefined = pipes[i];

                     if (!pipe) {
                            continue;
                     }

                     const level: LogLevel = pipe.level ?? LogLevel.INFO;

                     if (globalLevel & level & LogLevel.INFO) {
                            this.logger.info = _(pipe, LogLevel.INFO);
                     }

                     if (globalLevel & level & LogLevel.WARN) {
                            this.logger.warn = _(pipe, LogLevel.WARN);
                     }

                     if (globalLevel & level & LogLevel.ERROR) {
                            this.logger.error = _(pipe, LogLevel.ERROR);
                     }

                     if (globalLevel & level & LogLevel.VERBOSE) {
                            this.logger.verbose = _(pipe, LogLevel.VERBOSE);
                     }

                     if (globalLevel & level & LogLevel.DEBUG) {
                            this.logger.debug = _(pipe, LogLevel.DEBUG);
                     }
              }
       }
}
