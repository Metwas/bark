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

import type { ThemeToken } from "../core/Theme";
import type { LogLevel } from "./LogLevel";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * Default logger function type
 *
 * @public
 * @param {String} message
 */
export type Log = (message: string) => void;

/**
 * String callback function
 *
 * @public
 */
export type StringCallback = () => string;

/**
 * Number callback function
 *
 * @public
 */
export type NumberCallback = () => number;

/**
 * Bark logger context
 *
 * @public
 */
export type LogContext = {
       tokens: Record<string, ThemeToken & { key: string }>;
       tag?: () => string;
       level: LogLevel;
};
