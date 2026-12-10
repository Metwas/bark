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
import type { WebOptions } from "../../types/WebOptions";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * Native web HTML Destination interface
 *
 * @public
 */
export class HTMLWriter implements Destination {
       /**
        * @public
        */
       public constructor(options?: WebOptions) {
              if (options?.selector) {
                     this._el = document.querySelector(options.selector);
              }
       }

       /**
        * Element reference
        *
        * @private
        * @type {HTMLElement | null}
        */
       private _el: HTMLElement | null = null;

       /**
        * Writes the given string data to the configured @see HTMLElement via the native @see document API
        *
        * @public
        * @param {String} data
        */
       public write(data: string): void {
              if (this._el) {
                     this._el.insertAdjacentHTML("beforeend", data);
              }
       }

       /**
        * Clears all logs at the destination outputs
        *
        * @public
        */
       public clear(): void {
              if (this._el) {
                     this._el.innerHTML = "";
              }
       }
}
