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

import type { NumberCallback, StringCallback } from "../types/Log";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * Timezone offset (In minutes)
 *
 * @private
 * @type {Number}
 */
const TZ: number = new Date().getTimezoneOffset();

/**
 * Highly optimized cached time string function - returns hh:mm:ss format
 *
 * @public
 * @returns {StringCallback}
 */
export const time: StringCallback = createTime();

/**
 * Highly optimized cached date string function - returns dd:mm:yyyy format
 *
 * @public
 * @returns {StringCallback}
 */
export const date: StringCallback = createDate();

/**
 * Highly optimized cached date & time string function - returns dd:mm:yyyy hh:mm:ss format
 *
 * @public
 * @returns {StringCallback}
 */
export const datetime: StringCallback = createDatetime(date, time);

/**
 * Default Date.now() unix timestamp
 *
 * @public
 * @type {NumberCallback}
 */
export const timestamp: NumberCallback = Date.now;

/**
 * Creates a highly optimized cached date & time string function - returns dd:mm:yyyy hh:mm:ss format
 *
 * @public
 * @returns {StringCallback}
 */
export function createDatetime(
       date?: StringCallback,
       time?: StringCallback,
): StringCallback {
       const t: StringCallback = time ?? createTime();
       const d: StringCallback = date ?? createDate();

       return function (): string {
              return d() + " " + t();
       };
}

/**
 * Creates a highly optimized cached date string function - returns dd/mm/yyyy format
 *
 * @public
 * @returns {StringCallback}
 */
export function createDate(): StringCallback {
       let t: any = void 0;
       let df: string = "";

       const dmz: number = 86400000;
       let n: number;

       const cd: Function = function (): void {
              clearTimeout(t);
              n = Date.now();
              const tz: number = -TZ * 60_000; // timezone is in minutes, so correct to milliseconds
              const d: Datestamp = getDate(n + tz);

              df = d.day + "/" + d.month + "/" + d.year;

              const ln: number = n - TZ * 60_000;
              const ms: number = dmz - (ln % dmz);
              t = setTimeout(cd, ms);

              if (typeof t.unref === "function") {
                     t.unref();
              }
       };

       cd();

       /**
        * @returns {String}
        */
       return function (): string {
              return df;
       };
}

/**
 * Creates a highly optimized cached time string function
 *
 * @public
 * @returns {StringCallback}
 */
export function createTime(): StringCallback {
       let cs: number = 0;
       let cm: number = 0;
       let ch: number = 0;
       let m: string = "";
       let h: string = "";
       let ts: string = "";

       /**
        * @returns {String}
        */
       return function (): string {
              const n: number = Date.now();
              const s: number = Math.floor(n / 1000);

              if (s != cs) {
                     cs = s;
                     const mi: number = ((s / 60) | 0) - TZ;

                     if (cm != mi) {
                            cm = mi;
                            m = (cm % 60) + ":";

                            const ho: number = (mi / 60) | 0;

                            if (ch != ho) {
                                   ch = ho;
                                   h = (ch % 24) + ":";
                            }
                     }

                     ts = h + m + (s % 60);
              }

              return ts;
       };
}

/**
 * Date stamp components
 *
 * @public
 */
export type Datestamp = {
       /**
        * @public
        * @type {Number}
        */
       year: number;

       /**
        * @public
        * @type {Number}
        */
       month: number;

       /**
        * @public
        * @type {Number}
        */
       day: number;
};

/**
 * Date parts using Gregorian calendar calculation from the current unix timestamp
 *
 * @public
 * @param {Number} now
 * @returns {Object}
 */
export function getDate(now: number = Date.now()): Datestamp {
       const days: number = (now / 86_400_000) | 0;

       const z: number = days + 719468; // Gregorian - apply offset to start at March 01
       const era: number = (z / 146097) | 0; // 400 leap year pattern blocks
       const doe: number = z - era * 146097;

       const yoe: number =
              (((doe -
                     ((doe / 1460) | 0) +
                     ((doe / 36524) | 0) -
                     doe / 146096) |
                     0) /
                     365) |
              0;

       const y: number = yoe + era * 400;
       const doy: number =
              doe - (365 * yoe + ((yoe / 4) | 0) - ((yoe / 100) | 0));
       const mp: number = ((5 * doy + 2) / 153) | 0;
       const day: number = doy - (((153 * mp + 2) / 5) | 0) + 1;
       const month: number = mp + (mp < 10 ? 3 : -9);

       return {
              year: y + (month <= 2 ? 1 : 0),
              month,
              day,
       };
}
