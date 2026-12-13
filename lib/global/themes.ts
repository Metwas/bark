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

import type { JsonOptions } from "../types/JsonOptions";
import { Colors, defaultLevelColors } from "./colors";
import type { LogContext } from "../types";
import type { Theme } from "../core/Theme";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * Clean Text-only theme - Styling handled by the destination output not Bark
 *
 * @public
 * @param {String} template
 * @returns {Theme}
 */
export function nostyle(template?: string): Theme {
       return {
              $style: void 0,
              $: template ?? "{{tag}} {{time}} {{log}}",
       } as Theme;
}

/**
 * Basic text-only theme that follows the @see LogLevel color scheme
 *
 * @public
 * @param {String} template
 * @returns {Theme}
 */
export function basic(template?: string): Theme {
       return {
              $style: defaultLevelColors,
              $: template ?? "{{tag}} {{time}} {{log}}",
       } as Theme;
}

/**
 * Geeko theme that follows the @see LogLevel color scheme
 *
 * @public
 * @returns {Theme}
 */
export function geeko(): Theme {
       return {
              tag: {
                     style: {
                            info: {
                                   bg: Colors.brightGreen,
                                   fg: Colors.black,
                                   padding: 1,
                            },
                            warn: {
                                   bg: Colors.brightYellow,
                                   fg: Colors.black,
                                   padding: 1,
                            },
                            error: {
                                   bg: Colors.brightRed,
                                   fg: Colors.black,
                                   padding: 1,
                            },
                            debug: {
                                   bg: Colors.brightMagenta,
                                   fg: Colors.black,
                                   padding: 1,
                            },
                     },
              },
              time: {
                     style: {},
              },
              log: {
                     style: {},
              },
              $style: defaultLevelColors,
              $: "{{tag}} {{time}} {{log}}",
       } as Theme;
}

/**
 * Core JSON template record
 *
 * @private
 * @type {Record<string, string>}
 */
const JSON_BASE_TEMPLATE: Record<string, string> = {
       level: "{{level}}",
       time: "{{time}}",
       tag: "{{tag}}",
       log: "{{log}}",
};

/**
 * Extendable JSON theme template
 *
 * @public
 * @param {JsonOptions} options
 * @returns {Theme}
 */
export function json(options?: JsonOptions): Theme {
       const data: Record<string, unknown> | undefined = options?.data;
       const core: Record<string, string> = JSON_BASE_TEMPLATE;
       let s: string = "{";

       const cks: Array<string> = Object.keys(core);
       const l: number = cks.length;
       let i: number = 0;

       for (; i < l; ++i) {
              const k: string = cks[i]!;
              s += k + '":' + core[k];

              if (i < l - 1) {
                     s += ",";
              }
       }

       s += "}";

       return {
              level: {
                     value: (ctx?: LogContext): string => {
                            return ctx?.level ?? "";
                     },
              },
              $style: defaultLevelColors,
              $: s,
       } as Theme;
}
