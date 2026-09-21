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

import type { LogCompileProvider } from "../core/services/LogCompileProvider";
import type { Logger } from "../core/Logger";
import type { LogLevel } from "./LogLevel";
import type { Theme } from "../core/Theme";
import type { Pipe } from "../core/Pipe";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * @public
 */
export type LogFactoryFunction = (log: Logger) => LogCompileProvider;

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
       pipes?: Array<Pipe>;

       /**
        * Sets the global log level - overriding all @see Pipe interfaces connected.
        * Setting to 0xFF retores log levels configured by the @see Pipe interfaces
        *
        * @public
        * @param {LogLevel} level
        */
       level?: LogLevel | number;

       /**
        * Log custom label/tag
        *
        * @public
        * @type {String}
        */
       label?: string;

       /**
        * Log function(s) compiler provider
        *
        * @public
        * @type {LogFactoryFunction}
        */
       compiler?: LogFactoryFunction;

       /**
        * Logging theme style
        *
        * @public
        * @type {Theme}
        */
       theme?: Theme;
};
