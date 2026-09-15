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

import type { LevelOptions, Theme } from "@/types/Theme";
import { Colors } from "./colors";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * Basic @see LogLevel theme colors
 *
 * @public
 * @type {LevelOptions}
 */
export const BASIC_LEVEL_COLORS: LevelOptions = {
       info: {
              fg: Colors.brightWhite,
              bg: Colors.black,
       },
       warn: {
              fg: Colors.yellow,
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

export function basic(template?: string): Theme {
       return {
              $: {
                     level: {
                            value: (context: any): number => {
                                   return context.level;
                            },
                            root: BASIC_LEVEL_COLORS,
                            key: "le",
                     },
                     timestamp: {
                            value: (): number => {
                                   return Date.now();
                            },
                            dynamic: true,
                            key: "ts",
                     },
                     tag: {
                            fg: Colors.brightWhite,
                            bg: Colors.green,
                            value: (context: any): number => {
                                   return context.tag;
                            },
                            key: "ba",
                     },
                     message: {
                            root: BASIC_LEVEL_COLORS,
                            key: "m",
                     },
              },
              template: template ?? "$level $timestamp $tag $message",
       };
}

export function json(extend?: Record<string, any>): Theme {
       return {
              $: {},
              template: "{ level: $level, timestamp: $timestamp, tag: $badge, message: $message }",
       };
}

/**
 * Clean minimal logging output
 *
 * @public
 * @type {Theme}
 */
export const noStyle: Theme = "off";
