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
       type TokenSource,
       type TokenValue,
       type LogContext,
       type Token,
       LogLevel,
} from "../../types";

import type { LevelStyles, Theme, ThemeToken } from "../Theme";
import { Document } from "../Document";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * Serialized @see undefined
 *
 * @private
 * @type {String}
 */
const UNDEFINED: string = "undefined";

/**
 * Start token sequence
 *
 * @private
 * @type {String}
 */
const START: string = "{{";

/**
 * End token sequence
 *
 * @private
 * @type {String}
 */
const END: string = "}}";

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
       public theme(theme: Theme, ctx: LogContext): Document {
              const styles: LevelStyles | undefined = theme.$style;
              const document: Document = new Document();
              const template: string = theme.$;

              const tokens: Record<string, Token> = ctx.tokens;
              const l: number = template.length;
              let i: number = 0;

              const sl: number = START.length;
              const el: number = END.length;

              while ((i = template.indexOf(START, i)) !== -1) {
                     const end: number = template.indexOf(END, i);

                     if (end > -1) {
                            let key: string = template.substring(i + sl, end);
                            let token: ThemeToken | undefined = theme[key];
                            let base: ThemeToken | undefined = tokens[key];

                            if (!token && !base) {
                                   /** reject key as no configured tokens available */
                                   key = UNDEFINED;
                            } else {
                                   token ??= {};
                                   token.dynamic ??= base?.dynamic ?? false;
                                   token.value ??= base?.value ?? UNDEFINED;
                                   token.style ??= base?.style ?? styles;
                                   token.key ??= base?.key ?? key;

                                   const wrapped: string = this._wrap(
                                          token,
                                          document,
                                          ctx.level,
                                   );
                            }

                            i = end + el;
                     } else {
                            i++;
                     }

                     if (i >= l) {
                            break;
                     }
              }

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

       /**
        * Wraps the provided @see ThemeToken based on the configured level and styles
        *
        * @private
        * @param {LogLevel} level
        * @param {Document} document
        * @returns {String}
        */
       private _wrap(
              token: ThemeToken,
              document: Document,
              level: LogLevel,
       ): string {
              const _level: string = LogLevel[level]!;

              if (typeof _level !== "string" || !_level) {
                     return UNDEFINED;
              }

              const bindings: Record<string, unknown> = {};
              let serialized: string = "";

              if (token.value) {
                     const value: TokenValue | undefined = token.value;
                     const key: string = token.key!;

                     const type: string = typeof value;

                     if (
                            type !== "string" &&
                            type !== "number" &&
                            type !== "function"
                     ) {
                            const from: string = (value as TokenSource).from;

                            if (typeof from === "string") {
                                   switch (from) {
                                          case "arg":
                                                 serialized = key;
                                                 break;
                                          case "env":
                                                 serialized =
                                                        process.env[key] ??
                                                        UNDEFINED;
                                                 break;
                                          case "global":
                                          /** @TODO */
                                          default:
                                                 break;
                                   }
                            }
                     } else if (type === "function") {
                            let v: string = "";

                            if (token.dynamic) {
                                   bindings[key] = value;
                                   v = key + "()";
                            } else {
                                   try {
                                          v = (value as Function)();
                                   } catch (error: any) {
                                          v = UNDEFINED;
                                   }
                            }

                            serialized = v;
                     } else {
                            serialized = value as string;
                     }
              }

              console.log(serialized);
              document.bind(bindings);
              return serialized;
       }
}
