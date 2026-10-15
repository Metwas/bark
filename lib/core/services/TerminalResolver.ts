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

import { ColorFormatTypes, type Color } from "../../types";
import type { StyleResolver } from "./StyleResolver";
import type { Theme } from "../Theme";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * Core terminal based specific style resolver API
 *
 * @public
 */
export abstract class TerminalResolver implements StyleResolver {
       /**
        * Supported system color type
        *
        * @public
        * @type {ColorFormatTypes}
        */
       public abstract readonly type: ColorFormatTypes;

       /**
        * Resolves the given @see Theme to a serializable string output
        *
        * @public
        * @param {Theme} theme
        * @returns {String}
        */
       public abstract theme(theme: Theme): string;

       /**
        * Resolves foreground color for a given resolver interface
        *
        * @public
        * @param {Color} color
        * @returns {String}
        */
       public abstract foreground(color: Color): string;

       /**
        * Resolves background color for a given resolver interface
        *
        * @public
        * @param {Color} color
        * @returns {String}
        */
       public abstract background(color: Color): string;

       /**
        * Resolves background color for a given resolver interface
        *
        * @public
        * @returns {String}
        */
       public underline(): string {
              return "\x1b[4m";
       }

       /**
        * Resolves background color for a given resolver interface
        *
        * @public
        * @returns {String}
        */
       public dim(): string {
              return "\x1b[2m";
       }

       /**
        * Resolves background color for a given resolver interface
        *
        * @public
        * @returns {String}
        */
       public italic(): string {
              return "\x1b[3m";
       }

       /**
        * Resolves background color for a given resolver interface
        *
        * @public
        * @returns {String}
        */
       public bold(): string {
              return "\x1b[1m";
       }

       /**
        * Resolves background color for a given resolver interface
        *
        * @public
        * @returns {String}
        */
       public reset(): string {
              return "\x1b[0m";
       }
}
