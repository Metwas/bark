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

import type { StyleResolver } from "../core/services/StyleResolver";
import type { LogLevel } from "./LogLevel";
import type { Theme } from "../core/Theme";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * @public
 */
export type ConsoleOptions = {
       /**
        * @public
        * @type {LogLevel}
        */
       level?: LogLevel;

       /**
        * @public
        * @type {Boolean}
        */
       table?: boolean;
};

/**
 * Base web options
 *
 * @private
 */
type BaseWebOptions = {
       theme?: Theme;
       level?: LogLevel;
       styleResolver?: StyleResolver;
};

/**
 * Base web console options
 *
 * @public
 */
export type WebConsoleOptions = BaseWebOptions &
       ConsoleOptions & {
              $?: "console";
       };

/**
 * Base HTML element options
 *
 * @public
 */
export type WebHTMLOptions = BaseWebOptions & {
       $: "html";
} & { id: string };

/**
 * Web console & HTML element options
 *
 * @public
 */
export type WebOptions = WebConsoleOptions | WebHTMLOptions;
