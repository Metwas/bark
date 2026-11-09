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

import { LogLevel, type ColorFormatTypes, type LogContext } from "../../types";
import type { LevelStyles, TemplateProperties, Theme } from "../Theme";
import { Document } from "../Document";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * Core system specific style resolver API
 *
 * @public
 */
export abstract class StyleResolver {
       /**
        * Supported system color type
        *
        * @public
        * @type {ColorFormatTypes}
        */
       public abstract readonly type: ColorFormatTypes;

       /**
        * Resolves the given @see Theme to a serializable string output
        *
        * @public
        * @param {Theme} theme
        * @param {LogContext} ctx
        * @returns {Document | undefined}
        */
       public theme(theme: Theme, ctx: LogContext): Document | undefined {
              const styles: LevelStyles | undefined = theme.$style;
              const properties: TemplateProperties = theme;
              const template: string = theme.$;

              /**
               * - Split template to document -> line by line into string tokens
               * - Get & process styles for each level, returning [ThemeContext]
               * - Each document line must have the theme settings inserted pre AND/OR after the current line (token)
               */
              const tokens: Array<string> = template
                     .split(",")
                     .map((s) => s.trim());
              const document: Document = new Document();
              const core: any = ctx.tokens;

              const l: number = tokens.length;
              let i: number = 0;

              for (; i < l; ++i) {
                     const line: string | undefined = tokens[i];

                     if (line) {
                            document.write(line);
                     }
              }

              const level: string = LogLevel[ctx.level]?.toLowerCase();
              const style: LevelStyles | undefined = (styles as any)?.[level];

              if (!style) {
                     return void 0;
              }

              console.log(core, tokens, styles, ctx);
              return document;
       }

       /**
        * Resolves foreground color for a given resolver interface
        *
        * @public
        * @param {Number} c
        * @returns {String}
        */
       public abstract foreground(c: number): string;

       /**
        * Resolves background color for a given resolver interface
        *
        * @public
        * @param {Number} c
        * @returns {String}
        */
       public abstract background(c: number): string;

       /**
        * Resolves dim or opacity for a given resolver interface
        *
        * @public
        * @returns {String}
        */
       public abstract dim(): string;

       /**
        * Resolves italic decoration for a given resolver interface
        *
        * @public
        * @returns {String}
        */
       public abstract italic(): string;

       /**
        * Resolves underline decoration for a given resolver interface
        *
        * @public
        * @returns {String}
        */
       public abstract underline(): string;

       /**
        * Resolves bold decoration for a given resolver interface
        *
        * @public
        * @returns {String}
        */
       public abstract bold(): string;

       /**
        * Creates a reset string sequence for a given resolver interface
        *
        * @public
        * @returns {String}
        */
       public abstract reset(): string;
}
