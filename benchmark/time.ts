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

import { time, timestamp, datetime, getDate, date } from "@geeko/bark";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

const iterations: number = Number(10000);
const target: string | undefined = process.argv[2];

function dateNative(): string {
       const d = new Date();
       return d.getHours() + ":" + d.getMinutes() + ":" + d.getSeconds();
}

const d: Date = new Date();
function getDateNative(): any {
       return {
              year: d.getFullYear(),
              month: d.getMonth() + 1,
              day: d.getDate(),
       };
}

const n: number = Date.now();

switch (target) {
       case "timestamp":
              for (let i = 0; i < iterations; i++) {
                     const b = timestamp();
              }
              break;
       case "date":
              for (let i = 0; i < iterations; i++) {
                     const c = dateNative();
              }
              break;
       case "cache_time":
              for (let i = 0; i < iterations; i++) {
                     const a = time();
              }
              break;
       case "cache_date":
              for (let i = 0; i < iterations; i++) {
                     const g = date();
              }
              break;
       case "datetime":
              for (let i = 0; i < iterations; i++) {
                     const d = datetime();
              }
              break;
       case "getDate":
              for (let i = 0; i < iterations; i++) {
                     const e = getDate(n);
              }
              break;
       case "getDateNative":
              for (let i = 0; i < iterations; i++) {
                     const f = getDateNative();
              }
              break;
}
