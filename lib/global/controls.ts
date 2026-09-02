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
 * Moves the CLI cursor up by 1 line
 *
 * @public
 * @type {String}
 */
export const CLI_SHIFT_UP: string = "\x1B[1A";

/**
 * Clears the entire current line
 *
 * @public
 * @type {String}
 */
export const CLI_CLEAR_LINE: string = "\x1B[2K";

/**
 * Default JSON stringify tab size
 *
 * @public
 * @type {Number}
 */
export let JSON_TAB_SIZE: number = 4;
