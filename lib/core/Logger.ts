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

import type { LogLevel } from "../types/LogLevel";
import type { Pipe } from "./Pipe";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * Default logging API
 *
 * @public
 */
export interface Logger {
       /**
        * Outputs the log to the standard @see LogLevel.INFO configured @see Pipe destinations
        *
        * @public
        * @param {String} log
        */
       info(log: string): void;

       /**
        * Outputs the log to the standard @see LogLevel.WARN configured @see Pipe destinations
        *
        * @public
        * @param {String} log
        */
       warn(log: string): void;

       /**
        * Outputs the log to the standard @see LogLevel.VERBOSE configured @see Pipe destinations
        *
        * @public
        * @param {String} log
        */
       verbose(log: string): void;

       /**
        * Outputs the log to the standard @see LogLevel.ERROR configured @see Pipe destinations
        *
        * @public
        * @param {String} log
        */
       error(log: string): void;

       /**
        * Outputs the log to the standard @see LogLevel.DEBUG configured @see Pipe destinations
        *
        * @public
        * @param {String} log
        */
       debug(log: string): void;

       /**
        * Gets all attached @see Pipe interfaces to this Bark logger instance
        *
        * @public
        * @returns {Array<Pipe>}
        */
       pipes(): Array<Pipe>;

       /**
        * Sets the global log level - overriding all @see Pipe interfaces connected.
        * Setting to null or 0xff retores log levels configured by the @see Pipe interfaces
        *
        * @public
        * @param {LogLevel | number | null} level
        */
       level(level?: LogLevel | number | null): LogLevel;

       /**
        * Custom tag string for this @see Bark instance
        *
        * @public
        * @param {String} tag
        */
       tag(tag?: string): string;
}
