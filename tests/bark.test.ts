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

import { term, Bark, getDate } from "../lib/main";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

const log: Bark = new Bark({
       pipes: [term()],
});

const d = new Date();
const offset = -d.getTimezoneOffset() * 60_000;

d.setHours(23);
d.setMinutes(0);

d.setMinutes(d.getMinutes() + 30);
d.setMinutes(d.getMinutes() + 25);

setInterval(() => {
       log.info(JSON.stringify(getDate(d.getTime() + offset)));
}, 500);
// log.warn("[warn] Hello World!\n");
// log.error("[error] Hello World!\n");
// log.debug("[debug] Hello World!\n");
// log.verbose("[verbose] Hello World!\n");
