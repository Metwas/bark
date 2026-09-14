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

import type { Color } from "./Color";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

export type ThemeValueCallback = (context: any) => any;

export type CoreThemeOptions = {
       value?: string | ThemeValueCallback;
       dynamic?: boolean;
       key?: string;
       fg?: Color;
       bg?: Color;
};

export type LevelOptions = {
       info: CoreThemeOptions;
       warn: CoreThemeOptions;
       error: CoreThemeOptions;
       verbose: CoreThemeOptions;
       debug: CoreThemeOptions;
};

export type ThemeOptions =
       | LevelOptions
       | {
                [key: string]:
                       | LevelOptions
                       | (CoreThemeOptions & {
                                $?: LevelOptions | CoreThemeOptions;
                         });
         };

export type Theme =
       | "off"
       | {
                options: LevelOptions | ThemeOptions;
                template: string;
         };
