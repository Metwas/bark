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

import type { StyleResolver } from "../../core/services/StyleResolver";
import { ConsoleResolver } from "../../core/services/ConsoleResolver";
import { Console, type ConsoleOptions } from "./Console";
import { assignDefaultPipe } from "../../global/pipe";
import type { Theme } from "../../core/Theme";
import type { Pipe } from "../../core/Pipe";
import { isWeb } from "../../tools/runtime";
import { info } from "../../global/levels";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * Creates a new Web-based @see Destination either console output or document element referenced by id or class
 *
 * @public
 * @param {ConsoleOptions} options
 * @returns {Destination}
 */
export function web(
       options?: {
              $?: "console" | "document" | ".div";
              theme?: Theme;
              styleResolver?: StyleResolver;
       } & ConsoleOptions,
): Pipe {
       return {
              styleResolver: options?.styleResolver ?? new ConsoleResolver(),
              level: options?.level ? options.level : info(),
              destination: new Console(options),
              theme: options?.theme,
       };
}

if (isWeb()) {
       assignDefaultPipe(web());
}

export * from "../../exports";
