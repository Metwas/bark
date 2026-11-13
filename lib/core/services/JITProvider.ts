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
import type { Destination } from "../Destination";
import { LogLevel } from "../../types/LogLevel";
import type { Logger } from "../Logger";
import { Document } from "../Document";
import type { Theme } from "../Theme";
import { time } from "../../exports";
import type { Pipe } from "../Pipe";
import { EOL } from "node:os";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

const NL: string = JSON.stringify(EOL);

/**
 * Log function(s) cache type
 *
 * @public
 */
type LogCache = {
       writes: Array<Destination>;
       themes: Array<string>;
       keys: Array<string>;
       code: string;
};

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
       public constructor(public readonly logger: Logger) {
              this._cache = new Map<LogLevel, LogCache>();
       }

       /**
        * Log functions cache
        *
        * @private
        * @type {Map<LogLevel, LogCache>}
        */
       private _cache: Map<LogLevel, LogCache>;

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
              const self: this = this;

              this._cache.clear();

              const _ = function (pipe: Pipe, level: LogLevel): void {
                     const resolver: StyleResolver | undefined =
                            pipe.styleResolver;

                     const destination: Destination = pipe.destination;
                     const theme: Theme | undefined = pipe.theme;
                     let logs: LogCache;

                     if (self._cache.has(level) === false) {
                            logs = {
                                   writes: [],
                                   themes: [],
                                   code: "",
                                   keys: [],
                            };

                            self._cache.set(level, logs);
                     } else {
                            logs = self._cache.get(level)!;
                     }

                     const token: Document | undefined = theme
                            ? resolver?.theme(theme, {
                                     level: LogLevel.INFO,
                                     tokens: {
                                            log: {
                                                   value: { from: "arg" },
                                                   dynamic: true,
                                                   key: "m",
                                            },
                                            time: {
                                                   dynamic: true,
                                                   value: time,
                                            },
                                            tag: {
                                                   value: self.logger.tag(),
                                                   dynamic: false,
                                            },
                                     },
                              })
                            : void 0;

                     let themeKey: string = "";

                     //if (_theme) {
                     // themeKey = "t" + logs.themes.length;
                     // logs.themes.push("let " + themeKey + "=" + _theme);
                     // logs.themes.push(
                     //        "let time=" +
                     //               fstring(() => {
                     //                      return Date.now();
                     //               }) +
                     //               ";",
                     // );
                     // }

                     const key: string = "d" + logs.keys.length;
                     logs.code += `${key}.write(m + ${NL});`;
                     logs.writes.push(destination);
                     logs.keys.push(key);
              };

              for (; index < length; ++index) {
                     const pipe: Pipe | undefined = pipes[index];

                     if (!pipe) {
                            continue;
                     }

                     const level: LogLevel = pipe.level ?? LogLevel.INFO;

                     if (globalLevel & level & LogLevel.INFO) {
                            _(pipe, LogLevel.INFO);
                     }

                     // if (globalLevel & level & LogLevel.WARN) {
                     //        _(pipe, LogLevel.WARN);
                     // }

                     // if (globalLevel & level & LogLevel.ERROR) {
                     //        _(pipe, LogLevel.ERROR);
                     // }

                     // if (globalLevel & level & LogLevel.VERBOSE) {
                     //        _(pipe, LogLevel.VERBOSE);
                     // }

                     // if (globalLevel & level & LogLevel.DEBUG) {
                     //        _(pipe, LogLevel.DEBUG);
                     // }
              }

              if (this._cache.has(LogLevel.INFO)) {
                     const logs: LogCache = this._cache.get(LogLevel.INFO)!;

                     this.logger.info = new Function(
                            ...logs.keys,
                            `${logs.themes.length > 0 ? logs.themes.join(";") + ";" : ""}return function(m){${logs.code}}`,
                     )(...logs.writes);
              }

              if (this._cache.has(LogLevel.WARN)) {
                     const logs: LogCache = this._cache.get(LogLevel.WARN)!;

                     this.logger.warn = new Function(
                            ...logs.keys,
                            `return function(m){${logs.code}}`,
                     )(...logs.writes);
              }

              if (this._cache.has(LogLevel.ERROR)) {
                     const logs: LogCache = this._cache.get(LogLevel.ERROR)!;

                     this.logger.error = new Function(
                            ...logs.keys,
                            `return function(m){${logs.code}}`,
                     )(...logs.writes);
              }

              if (this._cache.has(LogLevel.VERBOSE)) {
                     const logs: LogCache = this._cache.get(LogLevel.VERBOSE)!;

                     this.logger.verbose = new Function(
                            ...logs.keys,
                            `return function(m){${logs.code}}`,
                     )(...logs.writes);
              }

              if (this._cache.has(LogLevel.DEBUG)) {
                     const logs: LogCache = this._cache.get(LogLevel.DEBUG)!;

                     this.logger.debug = new Function(
                            ...logs.keys,
                            `return function(m){${logs.code}}`,
                     )(...logs.writes);
              }
       }
}
