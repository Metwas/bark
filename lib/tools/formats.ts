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

import type { ArgFunction } from "../types/function";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * Gets the function source string from the provided @see Function.
 *
 * @public
 * @param {ArgFunction} fn
 * @returns {String}
 */
export function fstring(fn: ArgFunction): string {
       return fn.toString().replace(/\n/g, "").trim();
}

/**
 * Simple split & trim function
 *
 * @public
 * @param {String} x
 * @param {Number} d
 * @returns {Array<string>}
 */
export function split_t(x: string, d: number): Array<string> {
       const l: number = x.length;
       let i: number = 0;
       let p: number = 0;

       const s: Array<string> = [];

       for (; i < l; ++i) {
              const _c: number = x.charCodeAt(i);

              if (_c === d) {
                     s.push(x.substring(p, i).trim());
                     p = i + 1;
              }
       }

       if (p < l) {
              // some remainder
              s.push(x.substring(p).trim());
       }

       return s;
}
