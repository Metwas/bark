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

import { FileResolver } from "../../core/services/FileResolver";
import type { Pipe, PipeOutputOptions } from "../../core/Pipe";
import type { WriterOptions } from "../../types/WriterOptions";
import { getTerminalResolver } from "../../tools/terminal";
import type { Destination } from "../../core/Destination";
import { assignDefaultPipe } from "../../global/pipe";
import { debug, info } from "../../global/levels";
import { isNode } from "../../tools/runtime";
import { Writer } from "./Writer";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * Creates a new @see Destination interface pointing to the specified file path and 'info' log level
 *
 * @public
 * @param {string | WriterOptions & PipeOutputOptions} pathOrOptions
 * @returns {Pipe}
 */
export function file(
       pathOrOptions: string | (WriterOptions & PipeOutputOptions),
): Pipe {
       const options: WriterOptions & PipeOutputOptions =
              pathOrOptions as WriterOptions & PipeOutputOptions;

       return {
              styleResolver: options?.styleResolver ?? new FileResolver(),
              level: options?.level ? options.level : info(),
              destination: wfile(pathOrOptions),
              theme: options?.theme,
       };
}

/**
 * Creates a new @see Pipe interface pointing to the default stdout console
 *
 * @public
 * @param {WriterOptions & PipeOutputOptions & { stderr?: boolean  }} options
 * @returns {Pipe}
 */
export function term(
       options?: WriterOptions &
              PipeOutputOptions & {
                     stderr?: boolean;
              },
): Pipe {
       const _options: WriterOptions & PipeOutputOptions =
              options as WriterOptions & PipeOutputOptions;

       return {
              styleResolver: _options?.styleResolver ?? getTerminalResolver(),
              level: _options?.level ? _options.level : info(),
              destination: wterm(options),
              theme: options?.theme,
       };
}

/**
 * Creates a new @see Pipe interface pointing to the default stdout console with all log levels set
 *
 * @public
 * @param {WriterOptions & PipeOutputOptions} options
 * @returns {Pipe}
 */
export function dev(options?: WriterOptions & PipeOutputOptions): Pipe {
       return {
              styleResolver: options?.styleResolver ?? getTerminalResolver(),
              destination: wterm(options),
              theme: options?.theme,
              level: debug(),
       };
}

/**
 * Creates a new @see Pipe interface pointing to the default stdout console with all log levels set
 *
 * @public
 * @param {WriterOptions & PipeOutputOptions} options
 * @returns {Pipe}
 */
export function ndev(options?: WriterOptions & PipeOutputOptions): Pipe {
       return {
              styleResolver: options?.styleResolver ?? getTerminalResolver(),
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
       const options: WriterOptions = pathOrOptions as WriterOptions;

       return new Writer({
              $:
                     typeof pathOrOptions === "string"
                            ? pathOrOptions
                            : pathOrOptions.$,
              periodicFlush: options?.periodicFlush,
              highWaterMark: options?.highWaterMark,
              minLength: options?.minLength,
              maxWrite: options?.maxWrite,
              mode: options?.mode,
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
