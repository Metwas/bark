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

import type { ThemeToken } from "../core/Theme";
import type { LogContext } from "../types";
import { time } from "../tools/time";
import { EOL } from "node:os";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * ANSI reset code sequence
 *
 * @public
 * @type {String}
 */
export const ANSI_RESET: string = "\x1b[m";

/**
 * Moves the CLI cursor up by 1 line
 *
 * @public
 * @type {String}
 */
export const CLI_SHIFT_UP: string = "\x1B[1A";

/**
 * Clears the entire current line
 *
 * @public
 * @type {String}
 */
export const CLI_CLEAR_LINE: string = "\x1B[2K";

/**
 * Default JSON stringify tab size
 *
 * @public
 * @type {Number}
 */
export let JSON_TAB_SIZE: number = 4;

/**
 * Serialized @see undefined
 *
 * @public
 * @type {String}
 */
export const UNDEFINED: string = "undefined";

/**
 * Escaped os level newline charactor
 *
 * @public
 * @type {String}
 */
export const NEWLINE: string = EOL === "\r\n" ? '"\\r\\n"' : '"\\n"';

/**
 * Web console color escape code identifier
 *
 * @public
 * @type {String}
 */
export const WEB_COLOR_ESCAPE: string = '"\%c"';

/**
 * Start token sequence
 *
 * @private
 * @type {String}
 */
export const START: string = "{{";

/**
 * End token sequence
 *
 * @private
 * @type {String}
 */
export const END: string = "}}";

/**
 * Core default @see ThemeToken
 *
 * @public
 * @type {Record<string, ThemeToken>}
 */
export const CORE_TOKENS: Record<string, ThemeToken> = {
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
              value: (ctx?: LogContext): string => {
                     return ctx?.tag ?? "";
              },
              dynamic: false,
       },
};
