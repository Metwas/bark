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

import { Document } from "../core/Document";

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
 * @param {LogContext} ctx
 * @returns {String}
 */
export type StringCallback = (ctx?: LogContext) => string;

/**
 * Number callback function
 *
 * @public
 * @param {LogContext} ctx
 * @returns {Number}
 */
export type NumberCallback = (ctx?: LogContext) => number;

/**
 * @see Token value source references
 *
 * @public
 */
export type TokenSource = {
       from: "arg" | "global" | "env";
};

/**
 * @see Token value strong type
 *
 * @public
 */
export type TokenValue =
       string | number | StringCallback | NumberCallback | TokenSource;

/**
 * Log context token type
 *
 * @public
 */
export type Token = {
       /**
        * If set true & value is a callable, this will set the value to be updated on every log.
        *
        * @public
        * @type {Boolean}
        */
       dynamic?: boolean;

       /**
        * Runtime key reference.
        *
        * @public
        * @type {String}
        */
       key?: string;

       /**
        * Runtime value provider.
        *
        * @public
        * @type {TokenValue | undefined}
        */
       value?: TokenValue;
};

/**
 * Bark logger context
 *
 * @public
 */
export type LogContext = {
       tokens: Record<string, Token>;
       document: Document;
       level: string;
       tag: string;
};
