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

import { defaultLevelColors } from "./colors";
import type { Theme } from "../core/Theme";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * Basic text-only theme that follows the @see LogLevel color scheme
 *
 * @public
 * @returns {Theme}
 */
export function basic(): Theme {
       return {
              template: {
                     log: {
                            style: defaultLevelColors,
                     },
                     $: "$log",
              },
       };
}

/**
 * Extendable JSON theme template
 *
 * @public
 * @param {Record<string, any>} extend
 * @returns {Theme}
 */
export function json(extend?: Record<string, any>, pretty?: boolean): Theme {
       let base: string =
              "{ level: $level, time: $timestamp, tag: $tag, message: $log";
       let pad: string = pretty ? " " : "";

       if (extend) {
              for (let key in extend) {
                     const value: any = extend[key];

                     if (value !== void 0 && value !== null) {
                            base += "," + pad + key + ":" + pad + value;
                     }
              }
       }

       base += pad + "}";

       return {
              template: {
                     level: {
                            style: defaultLevelColors,
                     },
                     time: {
                            style: defaultLevelColors,
                            dynamic: true,
                     },
                     tag: {
                            style: defaultLevelColors,
                     },
                     log: {
                            style: defaultLevelColors,
                     },
                     $: base,
              },
       };
}
