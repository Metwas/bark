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
import { LogLevel } from "../../types/LogLevel";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * @public
 */
export type ConsoleOptions = {
       /**
        * @public
        * @type {LogLevel}
        */
       level?: LogLevel;

       /**
        * @public
        * @type {Boolean}
        */
       table?: boolean;
};

/**
 * Native web/node console Destination interface
 *
 * @public
 */
export class Console implements Destination {
       /**
        * @public
        */
       public constructor(options?: ConsoleOptions) {
              if (options?.table === true) {
                     this.write = console.table;
              } else {
                     switch (options?.level) {
                            case LogLevel.WARN:
                                   this.write = console.warn;
                                   break;
                            case LogLevel.ERROR:
                                   this.write = console.error;
                                   break;
                            case LogLevel.DEBUG:
                                   this.write = console.debug;
                                   break;
                            case LogLevel.INFO:
                            default:
                                   this.write = console.log;
                                   break;
                     }
              }

              console.clear = console.clear;
       }

       /**
        * Writes the given UTF-8 data to the native @see Console and ultimately the destination.
        *
        * @public
        * @param {String} data
        */
       public write(data: string): void {}

       /**
        * Clears all logs at the destination outputs
        *
        * @public
        */
       public clear(): void {}
}
