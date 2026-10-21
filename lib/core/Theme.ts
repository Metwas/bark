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

import type { LogContext } from "../types/Log";
import type { Color } from "../types/Color";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * @public
 */
export interface Style {
       /**
        * Foreground color for this Component
        *
        * @public
        * @type {Color}
        */
       fg?: Color;

       /**
        * Background color for this Component
        *
        * @public
        * @type {Color}
        */
       bg?: Color;

       /**
        * Component padding
        *
        * @public
        * @type {Number}
        */
       padding?: number;

       /**
        * Component margin
        *
        * @public
        * @type {Number}
        */
       margin?: number;

       /**
        * Component text italic flag
        *
        * @public
        * @type {Boolean}
        */
       italic?: boolean;

       /**
        * Component text underline flag
        *
        * @public
        * @type {Boolean}
        */
       underline?: boolean;

       /**
        * Component text bold flag
        *
        * @public
        * @type {Boolean}
        */
       bold?: boolean;
}

/**
 * Style for each given @see LogLevel
 *
 * @public
 */
export type LevelStyles = {
       verbose: Style;
       error: Style;
       debug: Style;
       info: Style;
       warn: Style;
};

/**
 * @public
 */
export interface ThemeToken<T = unknown> {
       /**
        * Runtime value provider.
        *
        * @public
        * @type {(ctx: LogContext) => T | T}
        */
       value?: (ctx: LogContext) => T | T;

       /**
        * If set true & value is a callable, this will set the value to be updated on every log.
        *
        * @public
        * @type {Boolean}
        */
       dynamic?: boolean;

       /**
        * Log level @see LevelStyles color definitions
        *
        * @public
        * @type {LevelStyles}
        */
       style?: LevelStyles;
}

/**
 * Configurable template string
 *
 * @public
 */
export type Template = {
       /**
        * Core template string
        *
        * @public
        * @type {String}
        */
       $: string;
};

/**
 * Configurable template properties and template string
 *
 * @public
 */
export interface TemplateProperties {
       /**
        * Property which is referenced in the @see $ template string
        *
        * @public
        * @type {ThemeToken}
        */
       [key: string]: ThemeToken | string;
}

/**
 * Core @see Bark theme API
 *
 * @public
 */
export type Theme = Template &
       TemplateProperties & {
              /**
               * Log level @see LevelStyles color definitions
               *
               * @public
               * @type {LevelStyles}
               */
              $style?: LevelStyles;
       };
