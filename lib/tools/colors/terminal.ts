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

import { ANSI_RESET } from "../../global/controls";
import { Colors } from "../../global/colors";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * Converts the provided r,g,b arguments to ANSI 256 escaoe string.
 *
 * @public
 * @param {RGB}
 * @returns {String}
 */
export function RGB_ANSI_256(x: number, background: boolean = false): string {
       const r: number = (x >> 16) & 0xff;
       const g: number = (x >> 8) & 0xff;
       const b: number = x & 0xff;

       const _r: number = Math.round((r / 255) * 5);
       const _g: number = Math.round((g / 255) * 5);
       const _b: number = Math.round((b / 255) * 5);

       return `\x1b[${background ? 48 : 38};5;${16 + 36 * _r + 6 * _g + _b}m`;
}

/**
 * Converts the provided r,g,b arguments to ANSI 16 escape string.
 *
 * @public
 * @param {RGB}
 * @param {Boolean} background - ANSI background codes are different to foreground
 * @returns {String}
 */
export function RGB_ANSI_16(x: number, background: boolean = false): string {
       let distance: number = Infinity;
       let best: number = 0;

       const r: number = (x >> 16) & 0xff;
       const g: number = (x >> 8) & 0xff;
       const b: number = x & 0xff;

       const colors: Array<number> = Object.values(Colors);

       for (let i = 0; i < 16; ++i) {
              const color: number = colors[i]!;

              const dr: number = r - ((color >> 16) & 0xff);
              const dg: number = g - ((color >> 8) & 0xff);
              const db: number = b - (color & 0xff);

              const d: number = dr * dr + dg * dg + db * db;

              if (d < distance) {
                     distance = d;
                     best = i;
              }
       }

       const code: number = background
              ? best < 8
                     ? 40 + best
                     : 100 + best - 8
              : best < 8
                ? 30 + best
                : 90 + best - 8;

       return `\x1b[${code}m`;
}

/**
 * RGB trucolor ANSI output [forecolor].
 *
 * @public
 * @param {RGB}
 * @returns {String}
 */
export function RGB_TRUECOLOR_FG(x: number): string {
       return `\x1b[38;2;${(x >> 16) & 0xff};${(x >> 8) & 0xff};${x & 0xff}m`;
}

/**
 * RGB trucolor ANSI output [backcolor].
 *
 * @public
 * @param {RGB}
 * @returns {String}
 */
export function RGB_TRUECOLOR_BG(x: number): string {
       return `\x1b[48;2;${(x >> 16) & 0xff};${(x >> 8) & 0xff};${x & 0xff}m`;
}

/**
 * Creates block tag element with the background + foreground colors set to the options provided
 *
 * @public
 * @param {String} tag
 * @param {Object} options
 * @returns {String}
 */
export function CREATE_ANSI_16_TAG(
       tag: string,
       options?: { fg?: number; bg?: number; padding?: number },
): string {
       let fg: number = options?.fg ?? Colors.black;
       let bg: number = options?.bg ?? Colors.brightWhite;
       let padding: number = options?.padding ?? 1;
       let pad: string = " ".repeat(padding);

       return (
              RGB_ANSI_16(bg, true) +
              RGB_ANSI_16(fg) +
              pad +
              tag +
              pad +
              ANSI_RESET
       );
}

/**
 * Creates block tag element with the background + foreground colors set to the options provided
 *
 * @public
 * @param {String} tag
 * @param {Object} options
 * @returns {String}
 */
export function CREATE_TAG(
       tag: string,
       options?: { bg?: number; fg?: number; padding?: number },
): string {
       let fg: number | undefined = options?.fg;
       let bg: number | undefined = options?.bg;
       let padding: number = options?.padding ?? 1;
       let pad: string = " ".repeat(padding);

       return (
              ((bg && RGB_TRUECOLOR_BG(bg)) || "") +
              ((fg && RGB_TRUECOLOR_FG(fg)) || "") +
              pad +
              tag +
              pad +
              ANSI_RESET
       );
}

/**
 * @private
 * @type {String}
 */
const lc: string = "";

/**
 * @private
 * @type {String}
 */
const rc: string = "";

/**
 * Creates rounded block tag element with the background + foreground colors set to the options provided
 *
 * @public
 * @param {String} tag
 * @param {Object} options
 * @returns {String}
 */
export function CREATE_ROUNDED_TAG(
       tag: string,
       options?: {
              fg?: number;
              bg?: number;
              accent?: number;
              padding?: number;
       },
): string {
       let fg: number = options?.fg ?? Colors.black;
       let bg: number = options?.bg ?? Colors.black;
       let accent: number = options?.accent ?? Colors.brightWhite;
       let padding: number = options?.padding ?? 1;
       let pad: string = " ".repeat(padding);

       return (
              RGB_ANSI_16(accent) +
              RGB_ANSI_16(bg, true) +
              lc +
              ANSI_RESET +
              RGB_ANSI_16(fg) +
              RGB_ANSI_16(accent, true) +
              pad +
              tag +
              pad +
              ANSI_RESET +
              RGB_ANSI_16(accent) +
              RGB_ANSI_16(bg, true) +
              rc +
              ANSI_RESET
       );
}
