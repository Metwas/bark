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

import type { Destination } from "./Destination";
import type { WriterOptions } from "@/types";
import { Writer } from "./Writer";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * Creates a new @see Writer destination interface pointing to the specified file path
 *
 * @public
 * @param {String | WriterOptions} pathOrOptions
 * @returns {Destination}
 */
export function file(pathOrOptions: string | WriterOptions): Destination {
       return new Writer({
              $:
                     typeof pathOrOptions === "string"
                            ? pathOrOptions
                            : pathOrOptions.$,
              periodicFlush: (pathOrOptions as WriterOptions)?.periodicFlush,
              highWaterMark: (pathOrOptions as WriterOptions)?.highWaterMark,
              minLength: (pathOrOptions as WriterOptions)?.minLength,
              maxWrite: (pathOrOptions as WriterOptions)?.maxWrite,
       });
}

/**
 * Creates a new @see Writer destination interface pointing to the default stdout console
 *
 * @public
 * @param {WriterOptions} options
 * @returns {Destination}
 */
export function term(options?: WriterOptions): Destination {
       return new Writer({
              periodicFlush: options?.periodicFlush,
              highWaterMark: options?.highWaterMark,
              minLength: options?.minLength,
              maxWrite: options?.maxWrite,
              $: process.stdout.fd,
       });
}

/**
 * Creates a new @see Writer destination pointing /dev/null interface
 *
 * @public
 * @param {WriterOptions} options
 * @returns {Destination}
 */
export function dev(options?: WriterOptions): Destination {
       return new Writer({
              periodicFlush: options?.periodicFlush,
              highWaterMark: options?.highWaterMark,
              minLength: options?.minLength,
              maxWrite: options?.maxWrite,
              $: "/dev/null",
       });
}
