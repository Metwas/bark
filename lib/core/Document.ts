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

export type DocumentWriteOptions = {
       line: string;
       arg: any;
};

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
       private _args: Array<any> = [];

       public bind(property: Record<string, unknown>): void {
              Object.assign(this._bindings, property);
       }

       public flag(arg: Array<string> | string): void {
              if (Array.isArray(arg)) {
                     this._args.push(...arg);
              } else {
                     this._args.push(arg);
              }
       }

       /**
        * Writes a newline of string code to the function
        *
        * @public
        * @param {String | DocumentWriteOptions} x
        */
       public write(x: string | DocumentWriteOptions): void {
              if (typeof x === "string") {
                     this._lines.push(x);
              } else if (x) {
                     const l: string = x.line;

                     if (Array.isArray(x.arg)) {
                            this._args.push(...x.arg);
                     }
              }
       }

       /**
        * Returns the string of all written lines of code
        *
        * @public
        * @returns {String}
        */
       public toString(): string {
              return this._lines.join("\n");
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
                     `return function (${self._args.join(",")}) {${self.toString()}};`,
              );

              return factory(...Object.values(self._bindings)) as any;
       }
}
