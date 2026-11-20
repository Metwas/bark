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

import type { LogCompileProvider } from "./services/LogCompileProvider";
import type { LogOptions } from "../types/LogOptions";
import { JITProvider } from "./services/JITProvider";
import { DEFAULT_PIPE } from "../global/pipe";
import { LogLevel } from "../types/LogLevel";
import type { Pipe } from "../core/Pipe";
import type { Logger } from "./Logger";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * @example
 * const log: Bark = new Bark({
        pipes: [term(), file("test.log")],
   });
 *
 * @public
 */
export class Bark implements Logger {
       /**
        * @public
        * @param {LogOptions} options
        */
       public constructor(options?: LogOptions) {
              this._compiler = options?.compiler
                     ? options.compiler(this)
                     : new JITProvider(this);

              this.level(options?.level);
              this._tag = options?.label ?? "App";

              if (!options?.pipes || options?.pipes?.length === 0) {
                     DEFAULT_PIPE && this.pipe(DEFAULT_PIPE);
              } else {
                     this.pipe(options.pipes);
              }
       }

       /**
        * Pipes reference
        *
        * @private
        * @type {Array<Pipe>}
        */
       private _pipes!: Array<Pipe>;

       /**
        * Sets the global log level - overriding all @see Pipe interfaces connected.
        * Setting to 0xFF retores log levels configured by the @see Pipe interfaces
        *
        * @public
        * @param {LogLevel} level
        */
       private _level: LogLevel | number = 0xff;

       /**
        * Custom output log tag
        *
        * @public
        * @type {String}
        */
       private _tag: string;

       /**
        * Log function(s) compiler provider reference
        *
        * @private
        * @type {LogCompileProvider}
        */
       private _compiler: LogCompileProvider;

       /**
        * Adds a new @see Pipe or @see Array<Pipe> destinations to this Bark instance
        *
        * @public
        * @param {Pipe | Array<Pipe>} pipe
        */
       public pipe(pipe: Pipe | Array<Pipe>): void {
              const pipes: Array<Pipe> = Array.isArray(pipe) ? pipe : [pipe];
              const length: number = pipes.length;
              let index: number = 0;

              if (!this._pipes) {
                     this._pipes = [];
              }

              for (; index < length; ++index) {
                     // remove from array if not valid
                     const pipe: Pipe | undefined = pipes[index];

                     if (
                            pipe &&
                            pipe.destination &&
                            this._pipes.indexOf(pipe) === -1
                     ) {
                            this._pipes.push(pipe);
                     }
              }

              this._compiler.compile();
       }

       /**
        * Gets all attached @see Pipe interfaces to this Bark logger instance
        *
        * @public
        * @returns {Array<Pipe>}
        */
       public pipes(): Array<Pipe> {
              return this._pipes;
       }

       /**
        * Custom tag string for this @see Bark instance
        *
        * @public
        * @param {String} tag
        */
       public tag(tag?: string): string {
              if (tag !== void 0 && tag !== this._tag) {
                     this._tag = tag;
                     this._compiler.compile();
              }

              return this._tag;
       }

       /**
        * Sets the global log level - overriding all @see Pipe interfaces connected.
        * Setting to null or 0xff retores log levels configured by the @see Pipe interfaces
        *
        * @public
        * @param {LogLevel | number | null} level
        */
       public level(level?: LogLevel | number | null): LogLevel {
              if (level !== void 0) {
                     if (level === null) {
                            level = 0xff;
                     }

                     this._level = level;
                     /** recompile */
                     this._compiler.compile();
              }

              return this._level;
       }

       /**
        * Clears all logs from all the destination @see Pipe interfaces
        *
        * @public
        */
       public clear(): void {
              const length: number = this._pipes.length;
              let index: number = 0;

              for (; index < length; ++index) {
                     const pipe: Pipe | undefined = this._pipes[index];

                     if (pipe?.destination) {
                            pipe.destination.clear();
                     }
              }
       }

       /**
        * Outputs the log to the standard @see LogLevel.INFO configured @see Pipe destinations
        *
        * @public
        * @param {String} log
        */
       public info(log: string): void {}

       /**
        * Outputs the log to the standard @see LogLevel.WARN configured @see Pipe destinations
        *
        * @public
        * @param {String} log
        */
       public warn(log: string): void {}

       /**
        * Outputs the log to the standard @see LogLevel.VERBOSE configured @see Pipe destinations
        *
        * @public
        * @param {String} log
        */
       public verbose(log: string): void {}

       /**
        * Outputs the log to the standard @see LogLevel.ERROR configured @see Pipe destinations
        *
        * @public
        * @param {String} log
        */
       public error(log: string): void {}

       /**
        * Outputs the log to the standard @see LogLevel.DEBUG configured @see Pipe destinations
        *
        * @public
        * @param {String} log
        */
       public debug(log: string): void {}
}
