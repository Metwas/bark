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

/**
 * RGB to hex helper function
 *
 * @public
 * @param {Number} r
 * @param {Number} g
 * @param {Number} b
 * @returns {Number}
 */
export const rgb = (r: number, g: number, b: number): number => {
       return (r << 16) | (g << 8) | b;
};

/**
 * HSV to hexidecimal RGB color space
 *
 * @public
 * @param {Number} h
 * @param {Number} s
 * @param {Number} v
 * @returns {Number}
 */
export function HSV_HEX(h: number, s: number = 1, v: number = 1): number {
       const f = (n: number) => {
              const k = (n + h / 60) % 6;
              return v - v * s * Math.max(0, Math.min(k, 4 - k, 1));
       };

       const r = Math.round(f(5) * 255);
       const g = Math.round(f(3) * 255);
       const b = Math.round(f(1) * 255);

       return (r << 16) | (g << 8) | b;
}

/**
 * Creates a @see Uint32Array of all colors in the rainbow spectrum given the resolution, which defaults to the full 360 hue
 *
 * @public
 * @param {Number} resolution
 * @returns {Uint32Array}
 */
export function createRainbowMap(resolution: number = 360): Uint32Array {
       const map: Uint32Array = new Uint32Array(resolution);

       let i: number = 0;

       for (; i < resolution; ++i) {
              const h = (i / resolution) * 360;
              const c = 1;
              const x = 1 - Math.abs(((h / 60) % 2) - 1);

              let r = 0,
                     g = 0,
                     b = 0;

              if (h < 60) {
                     r = c;
                     g = x;
              } else if (h < 120) {
                     r = x;
                     g = c;
              } else if (h < 180) {
                     g = c;
                     b = x;
              } else if (h < 240) {
                     g = x;
                     b = c;
              } else if (h < 300) {
                     r = x;
                     b = c;
              } else {
                     r = c;
                     b = x;
              }

              map[i] =
                     (Math.round(r * 255) << 16) |
                     (Math.round(g * 255) << 8) |
                     Math.round(b * 255);
       }

       return map;
}
