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

import {
       RGB_TRUECOLOR_BG,
       RGB_TRUECOLOR_FG,
} from "../../tools/colors/terminal";

import { TerminalResolver } from "./TerminalResolver";
import { ColorFormatTypes } from "../../types/Color";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * Truecolor based @see TerminalResolver style resolver
 *
 * @public
 */
export class TrueColorResolver extends TerminalResolver {
       /**
        * Supported system color type
        *
        * @public
        * @type {ColorFormatTypes}
        */
       public readonly type: ColorFormatTypes = ColorFormatTypes.truecolor;

       /**
        * Resolves foreground color for a given resolver interface
        *
        * @public
        * @param {Number} c
        * @returns {String}
        */
       public foreground(c: number): string {
              return RGB_TRUECOLOR_FG(c);
       }

       /**
        * Resolves background color for a given resolver interface
        *
        * @public
        * @param {Number} c
        * @returns {String}
        */
       public background(c: number): string {
              return RGB_TRUECOLOR_BG(c);
       }
}
