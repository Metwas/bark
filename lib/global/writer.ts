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
 * Default writer watermark (64 kb)
 *
 * @public
 * @type {Number}
 */
export const DEFAULT_HIGH_WATERMARK: number = 64 * 1024;

/**
 * default min buffered length before flush (0 kb)
 *
 * @public
 * @type {Number}
 */
export const DEFAULT_MIN_BUFFER_LENGTH: number = 0;

/**
 * Default max write length before flush (16 kb)
 *
 * @public
 * @type {Number}
 */
export const DEFAULT_MAX_BUFFER_WRITE: number = 16 * 1024;
