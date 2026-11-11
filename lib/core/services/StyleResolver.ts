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
       type ColorFormatTypes,
       type LogContext,
       type Token,
       LogLevel,
} from "../../types";

import type { LevelStyles, Theme, ThemeToken } from "../Theme";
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
              const baseStyles: LevelStyles | undefined = theme.$style;
              const document: Document = new Document();
              const template: string = theme.$;

              const tokens: Record<string, Token> = ctx.tokens;
              let h: Record<string, ThemeToken> = {};

              for (let ck in tokens) {
                     const core: Token | undefined = tokens[ck];

                     h[ck] = {
                            dynamic: core?.dynamic,
                            value: core?.value,
                            key: core?.key,
                     } as ThemeToken;
              }

              for (let tk in theme) {
                     if (tk && tk.indexOf("$") === 0) {
                            continue;
                     }

                     let custom: ThemeToken | undefined = theme[
                            tk
                     ] as ThemeToken;

                     if (h.hasOwnProperty(tk)) {
                            h[tk]!.dynamic = custom?.dynamic ?? h[tk]!.dynamic;
                            h[tk]!.value = custom?.value ?? h[tk]!.value;
                            h[tk]!.key = custom?.key ?? h[tk]!.key;
                     } else {
                            h[tk] = {
                                   dynamic: custom?.dynamic,
                                   value: custom?.value,
                                   key: custom?.key,
                            } as ThemeToken;
                     }
              }

              // template parts
              let clone: string = template;

              for (let k in h) {
                     const s: string = `$${k}`;
                     let i: number = 0;

                     while ((i = template.indexOf(s, i)) !== -1) {
                            console.log(i, k, s.length, h[k]);
                            const ref: ThemeToken = h[k]!;
                            clone = clone.replace(s, JSON.stringify(ref.value));
                            i += s.length;
                     }
              }

              let i = 0;
              let start = 0;
              let result = "";

              while ((i = clone.indexOf("$", start)) !== -1) {
                     result += clone.slice(start, i);
                     let end = i + 1;

                     while (end < clone.length) {
                            const c = clone.charCodeAt(end);

                            if (
                                   (c >= 65 && c <= 90) ||
                                   (c >= 97 && c <= 122) ||
                                   (c >= 48 && c <= 57) ||
                                   c === 95
                            ) {
                                   end++;
                            } else {
                                   break;
                            }
                     }

                     result += "undefined";
                     start = end;
              }

              clone = result + clone.slice(start);

              const f = new Function(
                     `return function(m){return console.log("Got: ", ${clone})}`,
              )();

              f();

              // const l: number = keys.length;
              // let i: number = 0;

              // for (; i < l; ++i) {
              //        const line: string | undefined = keys[i];

              //        if (line) {
              //               document.write(line);
              //        }
              // }

              const level: string = LogLevel[ctx.level]?.toLowerCase();
              const style: LevelStyles | undefined = (baseStyles as any)?.[
                     level
              ];

              if (!style) {
                     return void 0;
              }

              //console.log(properties, keys, tokens, styles, ctx);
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
