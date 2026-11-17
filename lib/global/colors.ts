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

import type { LevelStyles } from "../core/Theme";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * Common terminal colors
 *
 * @public
 */
export const Colors = {
       black: 0x000000,
       red: 0x800000,
       green: 0x008000,
       yellow: 0x808000,
       blue: 0x000080,
       magenta: 0x800080,
       cyan: 0x008080,
       white: 0xc0c0c0,

       brightBlack: 0x808080,
       brightRed: 0xff0000,
       brightGreen: 0x00ff00,
       brightYellow: 0xffff00,
       brightBlue: 0x0000ff,
       brightMagenta: 0xff00ff,
       brightCyan: 0x00ffff,
       brightWhite: 0xffffff,
} as const;

/**
 * Basic @see LogLevel @see Style
 *
 * @public
 * @type {LevelStyles}
 */
export const defaultLevelColors: LevelStyles = {
       info: {
              fg: Colors.brightWhite,
              bg: Colors.black,
       },
       warn: {
              fg: Colors.brightYellow,
              bg: Colors.black,
       },
       error: {
              fg: Colors.brightRed,
              bg: Colors.black,
       },
       verbose: {
              fg: Colors.brightCyan,
              bg: Colors.black,
       },
       debug: {
              fg: Colors.brightMagenta,
              bg: Colors.black,
       },
};
