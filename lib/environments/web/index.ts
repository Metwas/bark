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

import { assignDefaultPipe } from "../../global/pipe";
import { LogLevel } from "../../types/LogLevel";
import type { Theme } from "../../core/Theme";
import type { Pipe } from "../../core/Pipe";
import { isWeb } from "../../tools/runtime";
import { info } from "../../global/levels";
import { Console } from "./Console";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * Creates a new Web-based @see Destination either console output or document element referenced by id or class
 *
 * @public
 * @param {Any} options
 * @returns {Destination}
 */
export function web(options?: {
       $?: "console" | ".div";
       theme?: Theme;
       level?: LogLevel;
}): Pipe {
       return {
              destination: new Console(),
              theme: options?.theme,
              level: options?.level ? options.level : info(),
       };
}

if (isWeb()) {
       assignDefaultPipe(web());
}

export * from "../../exports";
