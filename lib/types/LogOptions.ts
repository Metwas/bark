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

import type { Pipe } from "@/interfaces/Pipe";
import type { Theme } from "./Theme";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * LogService constructor options
 *
 * @public
 */
export type LogOptions = {
       /**
        * List of pipe @see Destination references to connect to the logger
        *
        * @public
        * @type {Array<Pipe>}
        */
       pipes: Array<Pipe>;

       /**
        * Log custom label/tag
        *
        * @public
        * @type {String}
        */
       label?: string;

       /**
        * Logging theme style
        *
        * @public
        * @type {Theme}
        */
       theme?: Theme;
};
