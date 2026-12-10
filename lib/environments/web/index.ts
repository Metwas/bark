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
import { ElementResolver } from "../../core/services/ElementResolver";
import { ConsoleResolver } from "../../core/services/ConsoleResolver";
import { RawResolver } from "../../core/services/RawResolver";
import { NullWriter } from "../../core/services/NullWriter";
import type { Destination } from "../../core/Destination";
import type { WebOptions } from "../../types/WebOptions";
import { assignDefaultPipe } from "../../global/pipe";
import { ConsoleWriter } from "./ConsoleWriter";
import type { Pipe } from "../../core/Pipe";
import { isWeb } from "../../tools/runtime";
import { info } from "../../global/levels";
import { HTMLWriter } from "./HTMLWriter";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * Creates a new Web-based @see Destination either console output or document element referenced by id or class
 *
 * @public
 * @param {WebOptions & ConsoleOptions} options
 * @returns {Destination}
 */
export function web(options?: WebOptions): Pipe {
       let resolver: StyleResolver | undefined = options?.styleResolver;
       let destination: Destination;

       if (options?.selector && typeof options?.selector === "string") {
              if (typeof document === "undefined") {
                     // avoid setting html writer as document is undefined and will break - therefore return a null writer
                     resolver = new RawResolver();
                     destination = new NullWriter();
              } else {
                     resolver ??= new ElementResolver();
                     destination = new HTMLWriter(options);
              }
       } else {
              resolver ??= new ConsoleResolver();
              destination = new ConsoleWriter(options);
       }

       return {
              level: options?.level ? options.level : info(),
              styleResolver: resolver,
              destination: destination,
              theme: options?.theme,
       };
}

if (isWeb()) {
       assignDefaultPipe(web());
}

export * from "../../exports";
