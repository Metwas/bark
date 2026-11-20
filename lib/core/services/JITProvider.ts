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
import { LogLevel } from "../../types/LogLevel";
import { FileResolver } from "./FileResolver";
import { basic } from "../../global/themes";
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

              const theme: Function = function (
                     pipe: Pipe,
                     level: LogLevel,
                     document: Document,
              ): void {
                     const resolver: StyleResolver =
                            pipe.styleResolver ?? new FileResolver();

                     const destination: Destination = pipe.destination;
                     let theme: Theme | undefined = pipe.theme;

                     if (!theme) {
                            theme = basic();
                     }

                     let line: string | undefined = theme
                            ? resolver.theme(theme, {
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
                            document.write(`${key}.write(${line});`);
                     }
              };

              const map: Map<string, Document> = new Map();

              for (; i < l; ++i) {
                     const pipe: Pipe | undefined = pipes[i];

                     if (!pipe) {
                            continue;
                     }

                     const level: LogLevel = pipe.level ?? LogLevel.INFO;

                     if (globalLevel & level & LogLevel.INFO) {
                            if (map.has("info") === false) {
                                   map.set("info", new Document());
                            }

                            theme(pipe, LogLevel.INFO, map.get("info")!);
                     }

                     if (globalLevel & level & LogLevel.WARN) {
                            if (map.has("warn") === false) {
                                   map.set("warn", new Document());
                            }

                            theme(pipe, LogLevel.WARN, map.get("warn")!);
                     }

                     if (globalLevel & level & LogLevel.ERROR) {
                            if (map.has("error") === false) {
                                   map.set("error", new Document());
                            }

                            theme(pipe, LogLevel.ERROR, map.get("error")!);
                     }

                     if (globalLevel & level & LogLevel.VERBOSE) {
                            if (map.has("verbose") === false) {
                                   map.set("verbose", new Document());
                            }

                            theme(pipe, LogLevel.VERBOSE, map.get("verbose")!);
                     }

                     if (globalLevel & level & LogLevel.DEBUG) {
                            if (map.has("debug") === false) {
                                   map.set("debug", new Document());
                            }

                            theme(pipe, LogLevel.DEBUG, map.get("debug")!);
                     }
              }

              if (map.has("info")) {
                     self.logger.info = map.get("info")!.compile();
              }

              if (map.has("warn")) {
                     self.logger.warn = map.get("warn")!.compile();
              }

              if (map.has("error")) {
                     self.logger.error = map.get("error")!.compile();
              }

              if (map.has("verbose")) {
                     self.logger.verbose = map.get("verbose")!.compile();
              }

              if (map.has("debug")) {
                     self.logger.debug = map.get("debug")!.compile();
              }
       }
}
