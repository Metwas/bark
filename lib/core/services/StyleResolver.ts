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
       type Color,
       LogLevel,
} from "../../types";

import type { LevelStyles, Style, Theme, ThemeToken } from "../Theme";
import { Document } from "../Document";
import { EOL } from "node:os";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * Serialized @see undefined
 *
 * @public
 * @type {String}
 */
export const UNDEFINED: string = "undefined";

/**
 * Escaped os level newline charactor
 *
 * @public
 * @type {String}
 */
export const NEWLINE: string = EOL === "\r\n" ? '"\\r\\n"' : '"\\n"';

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
        * @returns {Strimg}
        */
       public theme(theme: Theme, ctx: LogContext): string {
              const template: string = theme.$.replace(/\"|\'/g, "");
              const styles: LevelStyles | undefined = theme.$style;
              const document: Document = ctx.document;

              const tokens: Record<string, Token> = ctx.tokens;
              let l: number = template.length;
              let i: number = 0;
              let e: number = 0;

              const sl: number = START.length;
              const el: number = END.length;

              let c: number = 0; // remainder cursor
              let w: Array<string | { dynamic: boolean; value: string }> = [];

              while ((i = template.indexOf(START, i)) !== -1) {
                     e = template.indexOf(END, i);

                     if (e > -1) {
                            let key: string = template.substring(i + sl, e);
                            let token: ThemeToken | undefined = theme[key];
                            let base: ThemeToken | undefined = tokens[key];

                            w.push(template.substring(c, i));
                            c = e + el;

                            if (!token && !base) {
                                   w.push(UNDEFINED);
                            } else {
                                   token ??= {};
                                   token.dynamic ??= base?.dynamic ?? false;
                                   token.value ??= base?.value ?? UNDEFINED;
                                   token.style ??= base?.style ?? styles;
                                   token.key ??= base?.key ?? key;

                                   w.push(
                                          this._wrap(
                                                 token,
                                                 document,
                                                 ctx.level,
                                          ),
                                   );
                            }

                            i = e + el;
                     } else {
                            i++;
                     }

                     if (i >= l) {
                            break;
                     }
              }

              if (e > 0 && e < l) {
                     const remainder: string = template.substring(e + el);
                     remainder?.length > 0 && w.push(remainder + '"');
              }

              let line: string = "";
              let s: boolean = false;
              l = w.length;
              i = 0;

              for (; i < l; ++i) {
                     const c:
                            | string
                            | { dynamic: boolean; value: string }
                            | undefined = w[i];

                     if (!c) {
                            continue;
                     }

                     if (!s) {
                            s = true;
                            line += '"';
                     }

                     const cd: boolean =
                            (c as { dynamic: boolean; value: string })
                                   .dynamic ?? false;

                     const cv: string = typeof c === "string" ? c : c?.value;

                     if (cd) {
                            line +=
                                   (s ? '"+' : "") +
                                   cv +
                                   (i + 1 === l ? "" : '+"');
                     } else {
                            line += cv;
                     }
              }

              return line + "+" + NEWLINE;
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
        * @returns {{ dynamic: boolean; value: string }}
        */
       private _wrap(
              token: ThemeToken,
              document: Document,
              level: LogLevel,
       ): { dynamic: boolean; value: string } {
              let bindings: Record<string, unknown> = {};
              let flags: Array<string> = [];
              let s: string = "";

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
                                                 flags.push(key);
                                                 s = key;
                                                 break;
                                          case "env":
                                                 s =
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

                            s = v;
                     } else {
                            s = String(value);
                     }
              }

              const _level: string | undefined = LogLevel[level]?.toLowerCase();
              const styles: LevelStyles | undefined = token.style;
              const dynamic: boolean = token.dynamic ?? false;

              if (_level && styles) {
                     const theme: Style | undefined = (styles as any)[_level];

                     if (theme) {
                            const codes: Array<string> = [];

                            if (typeof theme.fg === "number") {
                                   codes.push(this.foreground(theme.fg));
                            }

                            if (typeof theme.bg === "number") {
                                   codes.push(this.background(theme.bg));
                            }

                            if (theme.bold) {
                                   codes.push(this.bold());
                            }

                            if (theme.italic) {
                                   codes.push(this.italic());
                            }

                            if (theme.underline) {
                                   codes.push(this.underline());
                            }

                            s = this._decorate(
                                   this._padding(
                                          s,
                                          dynamic,
                                          theme.padding ?? 0,
                                   ),
                                   token.dynamic ?? false,
                                   codes,
                            );
                     }
              }

              document.bind(bindings);
              document.flag(flags);

              return {
                     dynamic: dynamic,
                     value: s,
              };
       }

       /**
        * Token padding helper function
        *
        * @private
        * @param {String} s
        * @param {Boolean} dynamic
        * @param {Number} pad
        * @returns {String}
        */
       private _padding(s: string, dynamic: boolean, pad: number): string {
              if (!pad) {
                     return s;
              }

              const sp: string = " ".repeat(pad);

              if (!dynamic) {
                     return sp + s + sp;
              }

              return `"${sp}"+${s}+"${sp}"`;
       }

       /**
        * Styles decorate helper function
        *
        * @private
        * @param {String} s
        * @param {Boolean} dynamic
        * @param {Array<string>} codes
        * @returns {String}
        */
       private _decorate(
              s: string,
              dynamic: boolean,
              codes: Array<string>,
       ): string {
              if (codes.length === 0) {
                     return s;
              }

              const c: string = codes.join("");

              if (!dynamic) {
                     return c + s + this.reset();
              }

              // `s` is a code expression here: close the literal, concat, reopen
              return '"' + c + '"+' + s + '+"' + this.reset() + '"';
       }
}
