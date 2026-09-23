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

import type { WriterOptions } from "../../types/WriterOptions";
import type { Destination } from "../../core/Destination";
import { assignDefaultPipe } from "../../global/pipe";
import type { LogLevel } from "../../types/LogLevel";
import { debug, info } from "../../global/levels";
import type { Theme } from "../../core/Theme";
import { isNode } from "../../tools/runtime";
import type { Pipe } from "../../core/Pipe";
import { Writer } from "./Writer";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * Creates a new @see Destination interface pointing to the specified file path and 'info' log level
 *
 * @public
 * @param {string | WriterOptions & { level?: LogLevel }} pathOrOptions
 * @returns {Destination}
 */
export function file(
       pathOrOptions:
              string | (WriterOptions & { level?: LogLevel; theme?: Theme }),
): Pipe {
       return {
              destination: wfile(pathOrOptions),
              theme: (pathOrOptions as any)?.theme,
              level: (pathOrOptions as any)?.level
                     ? (pathOrOptions as any).level
                     : info(),
       };
}

/**
 * Creates a new @see Pipe interface pointing to the default stdout console
 *
 * @public
 * @param {WriterOptions & { level?: LogLevel, stderr?: boolean  }} options
 * @returns {Destination}
 */
export function term(
       options?: WriterOptions & {
              level?: LogLevel;
              theme?: Theme;
              stderr?: boolean;
       },
): Pipe {
       return {
              level: (options as any)?.level ? (options as any).level : info(),
              destination: wterm(options),
              theme: options?.theme,
       };
}

/**
 * Creates a new @see Pipe interface pointing to the default stdout console with all log levels set
 *
 * @public
 * @param {WriterOptions} options
 * @returns {Destination}
 */
export function dev(options?: WriterOptions & { theme?: Theme }): Pipe {
       return {
              destination: wterm(options),
              theme: options?.theme,
              level: debug(),
       };
}

/**
 * Creates a new @see Pipe interface pointing to the default stdout console with all log levels set
 *
 * @public
 * @param {WriterOptions} options
 * @returns {Destination}
 */
export function ndev(options?: WriterOptions & { theme?: Theme }): Pipe {
       return {
              destination: wdev(options),
              theme: options?.theme,
              level: debug(),
       };
}

/**
 * Creates a new @see Writer destination interface pointing to the specified file path
 *
 * @public
 * @param {String | WriterOptions} pathOrOptions
 * @returns {Destination}
 */
export function wfile(pathOrOptions: string | WriterOptions): Destination {
       return new Writer({
              $:
                     typeof pathOrOptions === "string"
                            ? pathOrOptions
                            : pathOrOptions.$,
              periodicFlush: (pathOrOptions as WriterOptions)?.periodicFlush,
              highWaterMark: (pathOrOptions as WriterOptions)?.highWaterMark,
              minLength: (pathOrOptions as WriterOptions)?.minLength,
              maxWrite: (pathOrOptions as WriterOptions)?.maxWrite,
              mode: (pathOrOptions as WriterOptions)?.mode,
       });
}

/**
 * Creates a new @see Writer destination interface pointing to the default stdout console
 *
 * @public
 * @param {WriterOptions & & { stderr?: boolean  }} options
 * @returns {Destination}
 */
export function wterm(
       options?: WriterOptions & { stderr?: boolean },
): Destination {
       return new Writer({
              $: options?.stderr ? process.stderr.fd : process.stdout.fd,
              periodicFlush: options?.periodicFlush,
              highWaterMark: options?.highWaterMark,
              minLength: options?.minLength,
              maxWrite: options?.maxWrite,
       });
}

/**
 * Creates a new @see Writer destination pointing /dev/null interface
 *
 * @public
 * @param {WriterOptions} options
 * @returns {Destination}
 */
export function wdev(options?: WriterOptions): Destination {
       return new Writer({
              periodicFlush: options?.periodicFlush,
              highWaterMark: options?.highWaterMark,
              minLength: options?.minLength,
              maxWrite: options?.maxWrite,
              $: "/dev/null",
       });
}

if (isNode()) {
       assignDefaultPipe(term());
}

export * from "../../exports";
export * from "./Writer";
