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

import type { RGB } from "../types/Color";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * Common ANSI 16 colors
 *
 * @public
 */
export const Colors = {
       RGB: function (r: number, g: number, b: number): RGB {
              return [r, g, b];
       },
       black: [0, 0, 0],
       red: [128, 0, 0],
       green: [0, 128, 0],
       yellow: [128, 128, 0],
       blue: [0, 0, 128],
       magenta: [128, 0, 128],
       cyan: [0, 128, 128],
       white: [192, 192, 192],

       brightBlack: [128, 128, 128],
       brightRed: [255, 0, 0],
       brightGreen: [0, 255, 0],
       brightYellow: [255, 255, 0],
       brightBlue: [0, 0, 255],
       brightMagenta: [255, 0, 255],
       brightCyan: [0, 255, 255],
       brightWhite: [255, 255, 255],
} as const;
