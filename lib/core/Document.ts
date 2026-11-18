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

import type { ArgFunction } from "../types/function";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * JIT document writer interface
 *
 * @public
 */
export class Document {
       /**
        * @public
        */
       public constructor() {}

       /**
        * Function parameter bindings
        *
        * @private
        * @type {Record<string, any>}
        */
       private _bindings: Record<string, any> = {};

       /**
        * Function lines of code
        *
        * @private
        * @type {Array<string>}
        */
       private _lines: Array<string> = [];

       /**
        * Function arguments
        *
        * @private
        * @type {Array<string>}
        */
       private _flags: Array<any> = [];

       /**
        * Binds the given @see Record<string, unknown> as function bindings
        *
        * @public
        * @param {String} key
        * @param {Any} value
        */
       public bind(key: string, value: unknown): void {
              if (this._bindings[key] === void 0) {
                     this._bindings[key] = value;
              }
       }

       /**
        * Binds the given @see Array<string> as function arguments
        *
        * @public
        * @param {Array<string>} flags
        */
       public flag(flags: Array<string> | string): void {
              const _f: Array<string> = Array.isArray(flags) ? flags : [flags];
              const l: number = _f.length;
              let i: number = 0;

              for (; i < l; ++i) {
                     const flag: string | undefined = _f[i];

                     if (
                            !flag ||
                            typeof flag !== "string" ||
                            this._flags.indexOf(flag) > -1
                     ) {
                            continue;
                     }

                     this._flags.push(flag);
              }
       }

       /**
        * Writes a newline of string code to the function
        *
        * @public
        * @param {String} x
        */
       public write(x: string): void {
              this._lines.push(x);
       }

       /**
        * Returns the string of all written lines of code
        *
        * @public
        * @returns {String}
        */
       public toString(): string {
              return this._lines.join("");
       }

       /**
        * Returns new compiled @see Function with the lines of code and bindings assigned
        *
        * @public
        * @returns {ArgFunction}
        */
       public compile(): ArgFunction {
              const self: this = this;

              const factory = new Function(
                     ...Object.keys(self._bindings),
                     `return function (${self._flags.join(",")}) {${self.toString()}};`,
              );

              return factory(...Object.values(self._bindings)) as any;
       }
}
