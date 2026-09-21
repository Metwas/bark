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

import type { RGB } from "../../../types/Color";
import { Colors } from "../../../global/colors";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * ANSI reset.
 *
 * @public
 * @type {String}
 */
export const RESET: string = "\x1b[0m";

/**
 * Converts the provided r,g,b arguments to ANSI 256 escaoe string.
 *
 * @public
 * @param {RGB}
 * @returns
 */
export function RGB_ANSI_256(
       [r, g, b]: RGB,
       background: boolean = false,
): string {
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
 * @returns
 */
export function RGB_ANSI_16(
       [r, g, b]: RGB,
       background: boolean = false,
): string {
       let distance: number = Infinity;
       let best: number = 0;

       const keys: Array<string> = Object.keys(Colors);
       const length: number = 16;
       let index: number = 0;

       for (; index < length; ++index) {
              const key: string | undefined = keys[index];

              if (!key) {
                     continue;
              }

              const color: RGB = (Colors as any)[key] as RGB;

              const _r: number = r - color[0];
              const _g: number = g - color[1];
              const _b: number = b - color[2];

              const _d: number = _r * _r + _g * _g + _b * _b;

              if (_d < distance) {
                     distance = _d;
                     best = index;
              }
       }

       return `\x1b[${
              background
                     ? best < 8
                            ? 40 + best
                            : 100 + best - 8
                     : best < 8
                       ? 30 + best
                       : 90 + best - 8
       }m`;
}

/**
 * RGB trucolor ANSI output [forecolor].
 *
 * @public
 * @param {RGB}
 * @returns {String}
 */
export function RGB_TRUECOLOR_FG([r, g, b]: RGB): string {
       return `\x1b[38;2;${r};${g};${b}m`;
}

/**
 * RGB trucolor ANSI output [backcolor].
 *
 * @public
 * @param {RGB}
 * @returns {String}
 */
export function RGB_TRUECOLOR_BG([r, g, b]: RGB): string {
       return `\x1b[48;2;${r};${g};${b}m`;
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
       options?: { fg: RGB; bg: RGB; padding?: number },
): string {
       let fg: RGB = options?.fg ?? Colors.black;
       let bg: RGB = options?.bg ?? Colors.brightWhite;
       let padding: number = options?.padding ?? 1;
       let pad: string = " ".repeat(padding);

       return RGB_ANSI_16(bg, true) + RGB_ANSI_16(fg) + pad + tag + pad + RESET;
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
       options?: { fg?: RGB; bg?: RGB; accent?: RGB; padding?: number },
): string {
       let fg: RGB = options?.fg ?? Colors.black;
       let bg: RGB = options?.bg ?? Colors.black;
       let accent: RGB = options?.accent ?? Colors.brightWhite;
       let padding: number = options?.padding ?? 1;
       let pad: string = " ".repeat(padding);

       return (
              RGB_ANSI_16(accent) +
              RGB_ANSI_16(bg, true) +
              lc +
              RESET +
              RGB_ANSI_16(fg) +
              RGB_ANSI_16(accent, true) +
              pad +
              tag +
              pad +
              RESET +
              RGB_ANSI_16(accent) +
              RGB_ANSI_16(bg, true) +
              rc +
              RESET
       );
}
