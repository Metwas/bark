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
 * @public
 */
export enum FileWriteMode {
       APPEND = 1,
       WRITE = 2,
}

/**
 * @see Writer constructor options
 *
 * @public
 */
export type WriterOptions = {
       /**
        * Destination path or descriptor
        *
        * @public
        * @type {String | Number}
        */
       $?: string | number;

       /**
        * Minumum length before auto flush call
        *
        * @public
        * @type {Number}
        */
       minLength?: number;

       /**
        * Max buffered write before buffering next packet
        *
        * @public
        * @type {Number}
        */
       maxWrite?: number;

       /**
        * Writer backpressure watermark
        *
        * @public
        * @type {Number}
        */
       highWaterMark?: number;

       /**
        * Autoflush interval delay - 0=disabled
        *
        * @public
        * @type {Number}
        */
       periodicFlush?: number;

       /**
        * File open write mode
        *
        * @public
        * @type {FileWriteMode}
        */
       mode?: FileWriteMode;
};
