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
       LogLevel,
       verbose,
       debug,
       error,
       info,
       term,
       Bark,
       fstring,
       noStyle,
       Colors,
} from "@/environments/bun";
import {
       CREATE_ROUNDED_TAG,
       CREATE_TAG,
       RGB_ANSI_256,
       RGB_ANSI_16,
} from "@/tools/colors/term/chalk";
import { isBun, isNode, isWeb } from "@/tools/runtime";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

const log: Bark = new Bark({
       pipes: [term({ level: debug(), theme: noStyle })],
});

// log.info(CREATE_ROUNDED_TAG("Info") + " " + Date.now());

console.log(
       CREATE_TAG(
              "Is node: " +
                     isNode() +
                     " is bun: " +
                     isBun() +
                     " is Web: " +
                     isWeb(),
       ) +
              " " +
              Date.now() +
              " " +
              CREATE_TAG("Info") +
              " " +
              RGB_ANSI_16(Colors.red) +
              " test" +
              RGB_ANSI_256(Colors.blue) +
              " test 2",
);
// log.warn("[warn] Hello World!\n");
// log.error("[error] Hello World!\n");
// log.debug("[debug] Hello World!\n");
// log.verbose("[verbose] Hello World!\n");
