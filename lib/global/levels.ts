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

import { LogLevel } from "../types/LogLevel";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * Creates the default 'info' level tier which contains the 'info', 'warn' & 'error' logs
 *
 * @public
 * @returns {LogLevel}
 */
export function info(): LogLevel {
       return LogLevel.INFO | LogLevel.ERROR | LogLevel.WARN;
}

/**
 * Creates the default 'error' level tier which contains only 'error' logs
 *
 * @public
 * @returns {LogLevel}
 */
export function error(): LogLevel {
       return LogLevel.ERROR;
}

/**
 * Creates the default 'warn' level tier which contains the 'warn' & 'error' logs
 *
 * @public
 * @returns {LogLevel}
 */
export function warn(): LogLevel {
       return LogLevel.ERROR | LogLevel.WARN;
}

/**
 * Creates the default 'verbose' level tier which contains the 'verbose', 'info', 'warn' & 'error' logs
 *
 * @public
 * @returns {LogLevel}
 */
export function verbose(): LogLevel {
       return LogLevel.VERBOSE | LogLevel.INFO | LogLevel.ERROR | LogLevel.WARN;
}

/**
 * Creates the default 'debug' level tier which contains the 'debug', 'verbose', 'info', 'warn' & 'error' logs
 *
 * @public
 * @returns {LogLevel}
 */
export function debug(): LogLevel {
       return (
              LogLevel.DEBUG |
              LogLevel.VERBOSE |
              LogLevel.INFO |
              LogLevel.ERROR |
              LogLevel.WARN
       );
}
