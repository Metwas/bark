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

import {
       createRainbowMap,
       getTerminalType,
       Colors,
       basic,
       term,
       Bark,
       ColorFormatTypes,
       json,
} from "../lib/main";

import { CREATE_TAG } from "../lib/tools/colors/terminal";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

const log: Bark = new Bark({
       pipes: [term({ theme: json() })],
});

let i = 0;
let res = 3600;
let rainbow = createRainbowMap(res);

setInterval(() => {
       const hex: number = rainbow[i]!;

       log.info(
              CREATE_TAG("App", {
                     bg: hex,
                     fg: Colors.black,
              }) +
                     " " +
                     ColorFormatTypes[getTerminalType()] +
                     CREATE_TAG(hex.toString(16), {
                            fg: hex,
                     }),
       );

       i = (i + 5) % res;
}, 1000);
