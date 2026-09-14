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

import type { Destination } from "./Destination";
import type { LogLevel } from "@/types/LogLevel";
import type { Theme } from "@/types/Theme";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * Writer -> Destination pipe interface
 *
 * @public
 */
export interface Pipe {
       /**
        * @see Writable destination
        *
        * @public
        * @type {Destination}
        */
       destination: Destination;

       /**
        * Custom theme for this specific @see Pipe & destination interface
        *
        * @note This will override the global theme set by @see Bark
        * @public
        * @type {Theme}
        */
       theme?: Theme;

       /**
        * Log level filter for this given @see Pipe interface
        *
        * @public
        * @type {LogLevel}
        */
       level: LogLevel;
}
