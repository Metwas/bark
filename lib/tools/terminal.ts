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

import { TrueColorResolver } from "../core/services/TrueColorResolver";
import type { StyleResolver } from "../core/services/StyleResolver";
import { Ansi256Resolver } from "../core/services/ANSI256Resolver";
import { Ansi16Resolver } from "../core/services/ANSI16Resolver";
import { FileResolver } from "../core/services/FileResolver";
import { ColorFormatTypes } from "../types/Color";
import { getTerminalType } from "./runtime";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * @see TerminalResolver system supported helper function
 *
 * @public
 * @returns {TerminalResolver}
 */
export function getTerminalResolver(): StyleResolver {
       const type: ColorFormatTypes = getTerminalType();

       switch (type) {
              case ColorFormatTypes.truecolor:
                     return new TrueColorResolver();
              case ColorFormatTypes.ansi256:
                     return new Ansi256Resolver();
              case ColorFormatTypes.ansi16:
                     return new Ansi16Resolver();
              case ColorFormatTypes.NONE:
              default:
                     return new FileResolver();
       }
}
