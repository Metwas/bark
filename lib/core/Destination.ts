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

/**
 * @see Pipe destination interface
 *
 * @public
 */
export interface Destination {
       /**
        * Writes the given UTF-8 data to the pending buffer and ultimately the destination.
        *
        * @public
        * @param {String} data
        */
       write(data: string): void;

       /**
        * Clears all logs at the destination outputs
        *
        * @public
        */
       clear(): void;
}

/**
 * Native buffered destination inteface
 *
 * @public
 */
export interface BufferedDestination extends Destination {
       /**
        * Explicitly flush pending data asynchronously
        *
        * @public
        * @returns {Promise<void>}
        */
       flushAsync(): Promise<void>;

       /**
        * Writes the given UTF-8 data to the pending buffer and ultimately the destination.
        *
        * @public
        * @param {String} data
        * @returns {Boolean} True if backpressure needs to be applied
        */
       write(data: string): boolean;

       /**
        * Explicitly flush pending data synchronously
        *
        * @public
        */
       flush(): void;

       /**
        * Close the writer after flushing.
        *
        * @public
        * @returns {Promise<void>}
        */
       end(): Promise<void>;

       /**
        * Detaches the writer - allowing the current process to exit while the stream is open.
        *
        * @public
        */
       unref(): void;
}
