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

import type { LogLevel } from "@/types/LogLevel";
import type { Theme } from "@/types";
import { Colors } from "@/main";
/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

export function createThemeString(theme: Theme, level: LogLevel): string {
       return "'\u001b[48;2;30;144;120m\u001b[38;2;255;255;255m App \u001b[0m '";
}

export function basic(): Theme {
       return {
              options: {
                     level: {
                            value: (context: any): number => {
                                   return context.level;
                            },
                            $: {}, // inherit from
                            key: "le",
                     },
                     timestamp: {
                            value: (): number => {
                                   return Date.now();
                            },
                            dynamic: true,
                            key: "ts",
                     },
                     badge: {
                            fg: Colors.brightWhite,
                            bg: Colors.green,
                            value: "App",
                            key: "ba",
                     },
              },
              template: "$level $timestamp $badge $message",
       };
}

export function json(props?: any): Theme {
       return {
              options: {},
              template: "{ $level, $timestamp, $badge, $message }",
       };
}
