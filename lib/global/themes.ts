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

import type { Theme } from "@/types/Theme";
import { Colors } from "./colors";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * Clean minimal logging output, with each @see LogLevel outputting the standard respected terminal colors
 *
 * @public
 * @type {Theme}
 */
export const clean: Theme = {
       info: {
              fg: Colors.green,
              bg: [0, 0, 0],
              chips: false,
       },
       verbose: {
              fg: Colors.magenta,
              bg: [0, 0, 0],
              chips: false,
       },
       debug: {
              fg: Colors.cyan,
              bg: [0, 0, 0],
              chips: false,
       },
       warn: {
              fg: Colors.yellow,
              bg: [0, 0, 0],
              chips: false,
       },
       error: {
              fg: Colors.red,
              bg: [0, 0, 0],
              chips: false,
       },
};

/**
 * Default 'geeko' theme - enables terminal color & chips
 *
 * @public
 * @type {Theme}
 */
export const geeko: Theme = {
       info: {
              fg: [255, 255, 255],
              bg: [0, 0, 0],
              chips: {
                     bg: [255, 255, 255],
                     fg: [0, 0, 0],
                     rounded: true,
                     padding: 1,
              },
       },
       verbose: {
              fg: [255, 255, 255],
              bg: [0, 0, 0],
              chips: {
                     bg: [255, 255, 255],
                     fg: [0, 0, 0],
                     rounded: true,
                     padding: 1,
              },
       },
       debug: {
              fg: [255, 255, 255],
              bg: [0, 0, 0],
              chips: {
                     bg: [255, 255, 255],
                     fg: [0, 0, 0],
                     rounded: true,
                     padding: 1,
              },
       },
       warn: {
              fg: [255, 255, 255],
              bg: [0, 0, 0],
              chips: {
                     bg: [255, 255, 255],
                     fg: [0, 0, 0],
                     rounded: true,
                     padding: 1,
              },
       },
       error: {
              fg: [255, 255, 255],
              bg: [0, 0, 0],
              chips: {
                     bg: [255, 255, 255],
                     fg: [0, 0, 0],
                     rounded: true,
                     padding: 1,
              },
       },
};

/**
 * Clean minimal logging output, with each @see LogLevel outputting the standard respected terminal colors
 *
 * @public
 * @type {Theme}
 */
export const noStyle: Theme = "off";
