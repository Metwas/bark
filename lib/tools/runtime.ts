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
 * Helper function for determining if the current environment is Nodejs.
 *
 * @public
 * @returns {Boolean}
 */
export function isNode(): boolean {
       return (
              typeof process !== "undefined" &&
              !!process.versions?.node && // bun includes node version, so check if truely node, as bun won't be on the list
              !process.versions?.bun
       );
}

/**
 * Helper function for determining if the current environment is Bun.
 *
 * @public
 * @returns {Boolean}
 */
export function isBun(): boolean {
       return typeof process !== "undefined" && !!process.versions?.bun;
}

/**
 * Helper function for determining if the current environment is some web technologies such as browser, web-workers, solidjs, angular, react, etc.
 *
 * @public
 * @returns {Boolean}
 */
export function isWeb(): boolean {
       if (isNode() || isBun()) {
              return false;
       }

       return typeof window !== "undefined" || typeof self !== "undefined"; // self for web-worker
}
