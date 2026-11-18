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

import { ColorFormatTypes } from "../../types/Color";
import { StyleResolver } from "./StyleResolver";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * Core File based specific style resolver API
 *
 * @public
 */
export class FileResolver extends StyleResolver {
       /**
        * Supported system color type
        *
        * @public
        * @type {ColorFormatTypes}
        */
       public readonly type: ColorFormatTypes = ColorFormatTypes.NONE;

       /**
        * Resolves foreground color
        *
        * @public
        * @param {Number} c
        * @returns {String}
        */
       public foreground(c: number): string {
              return "";
       }

       /**
        * Resolves background color
        *
        * @public
        * @param {Number} c
        * @returns {String}
        */
       public background(c: number): string {
              return "";
       }

       /**
        * Returns the supported 'underline' code style
        *
        * @public
        * @returns {String}
        */
       public underline(): string {
              return "";
       }

       /**
        * Returns the supported 'dim' code style
        *
        * @public
        * @returns {String}
        */
       public dim(): string {
              return "";
       }

       /**
        * Returns the supported 'italic' code style
        *
        * @public
        * @returns {String}
        */
       public italic(): string {
              return "";
       }

       /**
        * Returns the supported 'bold' code style
        *
        * @public
        * @returns {String}
        */
       public bold(): string {
              return "";
       }

       /**
        * Returns the supported 'reset' code
        *
        * @public
        * @returns {String}
        */
       public reset(): string {
              return "";
       }
}
