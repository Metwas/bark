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

import type { Destination } from "../../core/Destination";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * Native web/node console Destination interface
 *
 * @public
 */
export class Console implements Destination {
       /**
        * @public
        */
       public constructor() {
              this._log = console.log;
       }

       /**
        * @private
        * @type {Function}
        */
       private _log: Function;

       /**
        * Writes the given UTF-8 data to the native @see Console and ultimately the destination.
        *
        * @public
        * @param {String} data
        * @returns {Boolean} True if backpressure needs to be applied
        */
       public write(data: string): boolean {
              this._log(data);
              return true;
       }

       /**
        * Clears all logs at the destination outputs
        *
        * @public
        */
       public clear(): void {
              console.clear();
       }
}
