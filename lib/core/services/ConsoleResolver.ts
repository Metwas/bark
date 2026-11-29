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
       ColorFormatTypes,
       type TokenSource,
       type LogContext,
       type TokenValue,
       type Token,
} from "../../types";

import { END, WEB_COLOR_ESCAPE, START, UNDEFINED } from "../../global/controls";
import type { LevelStyles, Style, Theme, ThemeToken } from "../Theme";
import { padding, StyleResolver } from "./StyleResolver";
import { Document } from "../Document";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * Native Web/Node console based style resolver
 *
 * @public
 */
export class ConsoleResolver extends StyleResolver {
       /**
        * Supported system color type
        *
        * @public
        * @type {ColorFormatTypes}
        */
       public readonly type: ColorFormatTypes = ColorFormatTypes.WEB_CONSOLE;

       /**
        * Resolves dim or opacity for a given resolver interface
        *
        * @public
        * @returns {String}
        */
       public override dim(): string {
              throw new Error("Method not implemented.");
       }

       /**
        * Resolves italic decoration for a given resolver interface
        *
        * @public
        * @returns {String}
        */
       public override italic(): string {
              throw new Error("Method not implemented.");
       }

       /**
        * Resolves underline decoration for a given resolver interface
        *
        * @public
        * @returns {String}
        */
       public override underline(): string {
              throw new Error("Method not implemented.");
       }

       /**
        * Resolves bold decoration for a given resolver interface
        *
        * @public
        * @returns {String}
        */
       public override bold(): string {
              throw new Error("Method not implemented.");
       }

       /**
        * Creates a reset string sequence for a given resolver interface
        *
        * @public
        * @returns {String}
        */
       public override reset(): string {
              throw new Error("Method not implemented.");
       }

       /**
        * Resolves foreground color
        *
        * @public
        * @param {Number} c
        * @returns {String}
        */
       public foreground(c: number): string {
              return "color:#" + c.toString(16);
       }

       /**
        * Resolves background color
        *
        * @public
        * @param {Number} c
        * @returns {String}
        */
       public background(c: number): string {
              return "background-color:#" + c.toString(16);
       }

       /**
        * Resolves the given @see Theme to a serializable string output
        *
        * @public
        * @param {Theme} theme
        * @param {LogContext} ctx
        * @returns {Strimg}
        */
       public override theme(theme: Theme, ctx: LogContext): string {
              const template: string = theme.$.replace(/\"|\'/g, "");
              const _styles: LevelStyles | undefined = theme.$style;
              const document: Document = ctx.document;

              const tokens: Record<string, Token> = ctx.tokens;
              let l: number = template.length;
              let i: number = 0;
              let e: number = 0;

              const sl: number = START.length;
              const el: number = END.length;

              let c: number = 0; // remainder cursor
              let w: Array<
                     | string
                     | { dynamic: boolean; value: string; styles: string }
              > = [];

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
                                   token.style ??= base?.style ?? _styles;
                                   token.key ??= base?.key ?? key;

                                   w.push(wrap(this, token, document, ctx));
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

              let cstyles: string = "";

              for (; i < l; ++i) {
                     const c:
                            | string
                            | {
                                   dynamic: boolean;
                                   styles: string;
                                   value: string;
                            }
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
                     const cs: string = typeof c === "string" ? "" : c?.styles;
                     const cv: string = typeof c === "string" ? c : c?.value;

                     if (cd) {
                            line +=
                                   (s ? '"+' : "") +
                                   cv +
                                   (i + 1 === l ? "" : '+"');
                     } else {
                            line += cv;
                     }

                     if (cs) {
                            cstyles += ',"' + cs + '"';
                     }
              }

              return line + cstyles;
       }
}

/**
 * Wraps the provided @see ThemeToken based on the configured level and styles
 *
 * @private
 * @param {ThemeToken} token
 * @param {Document} document
 * @param {LogContext} ctx
 * @returns {{ dynamic: boolean; value: string }}
 */
function wrap(
       resolver: StyleResolver,
       token: ThemeToken,
       document: Document,
       ctx: LogContext,
): { dynamic: boolean; value: string; styles: string } {
       let flags: Array<string> = [];
       let _styles: string = "";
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
                                          s = process.env[key] ?? UNDEFINED;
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
                            document.bind(key, value);
                            v = key + "()";
                     } else {
                            try {
                                   v = (value as Function)(ctx);
                            } catch (error: any) {
                                   v = UNDEFINED;
                            }
                     }

                     s = v;
              } else {
                     s = String(value);
              }
       }

       const styles: LevelStyles | undefined = token.style;
       const dynamic: boolean = token.dynamic ?? false;
       const _level: string | undefined = ctx.level;

       if (_level && styles) {
              const theme: Style | undefined = (styles as any)[
                     _level.toLowerCase()
              ];

              if (theme) {
                     const codes: Array<string> = [];

                     if (typeof theme.fg === "number") {
                            codes.push(resolver.foreground(theme.fg));
                     }

                     if (typeof theme.bg === "number") {
                            codes.push(resolver.background(theme.bg));
                     }

                     if (theme.bold) {
                            codes.push(resolver.bold());
                     }

                     if (theme.italic) {
                            codes.push(resolver.italic());
                     }

                     if (theme.underline) {
                            codes.push(resolver.underline());
                     }

                     _styles = codes.join(";");

                     s = decorate(
                            s,
                            token.dynamic ?? false,
                            codes,
                            theme.padding
                     );
              }
       }

       document.flag(flags);

       return {
              styles: _styles,
              dynamic: dynamic,
              value: s,
       };
}

/**
 * Styles decorate helper function
 *
 * @private
 * @param {String} s
 * @param {Boolean} dynamic
 * @param {Array<string>} codes
 * @param {Number} pad
 * @returns {String}
 */
function decorate(
       s: string,
       dynamic: boolean,
       codes: Array<string>,
       pad?: number
): string {
       if (codes.length === 0) {
              return s;
       }

       s = padding(s, dynamic, pad ?? 0);

       if (!dynamic) {
              return "%c" + s;
       }

       return '"' + "%c" + '"+' + s;
}
