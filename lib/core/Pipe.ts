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

import type { StyleResolver } from "./services/StyleResolver";
import type { LogLevel } from "../types/LogLevel";
import type { Destination } from "./Destination";
import type { Theme } from "./Theme";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * @see Pipe rendered output options
 *
 * @public
 */
export interface PipeOutputOptions {
       /**
        * Custom theme for this specific @see Pipe & destination interface
        *
        * @public
        * @type {Theme}
        */
       theme?: Theme;

       /**
        * Custom theme resolver
        *
        * @public
        * @type {StyleResolver}
        */
       styleResolver?: StyleResolver;

       /**
        * Log level filter for this given @see Pipe interface
        *
        * @public
        * @type {LogLevel}
        */
       level?: LogLevel;
}

/**
 * Writer -> Destination pipe interface
 *
 * @public
 */
export interface Pipe extends PipeOutputOptions {
       /**
        * @see Writable destination
        *
        * @public
        * @type {Destination}
        */
       destination: Destination;
}
