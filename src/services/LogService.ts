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

import { LogConstructorOptions } from "../types/LogConstructorOptions";
import { LogLevel } from "../../lib/types/LogLevel";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/
console.log("\u001b[48;2;30;144;120m\u001b[38;2;255;255;255m App \u001b[0m");
const pill =
       "\u001b[38;2;0;180;90m\u001b[0m\u001b[38;2;0;0;0m\u001b[48;2;0;180;90m INFO \u001b[0m\u001b[38;2;0;180;90m\u001b[0m";

const RESET = "\u001b[0m";

export enum LogLevel {
       quiet = 1,
       error = 2,
       warn = 4,
       info = 8,
       verbose = 16,
       debug = 32,
}

const level = LogLevel.warn;
const mask = level | (level - 1);

function fg(r: number, g: number, b: number) {
       return `\u001b[38;2;${r};${g};${b}m`;
}

function bg(r: number, g: number, b: number) {
       return `\u001b[48;2;${r};${g};${b}m`;
}

const LEVELS: any = {
       info: { fg: [0, 0, 0], bg: [0, 180, 90], label: " INFO " },
       warn: { fg: [0, 0, 0], bg: [255, 180, 0], label: " WARN " },
       error: { fg: [255, 255, 255], bg: [220, 50, 50], label: " ERROR " },
       debug: { fg: [255, 255, 255], bg: [80, 120, 255], label: " DEBUG " },
};

/**
 * Global Logger service
 *
 * @public
 */
export class LogService {
       /**
        * Initializes this log provider with the given @see LogConstructorOptions
        *
        * @public
        * @param {LogConstructorOptions} options
        */
       public constructor(options?: LogConstructorOptions) {
              this._title = this.title(options?.title ?? "App");
              this._level = options?.level ?? LogLevel.info;

              // @TODO: this.format(); format schema

              /** Remove any NodeJS warning messages if not set to debug */
              if (this._level < LogLevel.debug) {
                     process.removeAllListeners("warning");
              }
       }

       /**
        * Logger title
        *
        * @private
        * @type {String}
        */
       private _title: string;

       /**
        * Logger message level filter
        *
        * @private
        * @type {LogLevel}
        */
       private _level: LogLevel;

       /**
        * Underlying @see Transport(s) logger provider
        *
        * @private
        * @type {Logger}
        */
       private _logger: Logger;

       /**
        * Output styling template configuration
        *
        * @private
        * @type {Template}
        */
       private _template: Template;

       /**
        * Metadata cache reference
        *
        * @private
        * @type {Object | undefined}
        */
       private _metacache: object | undefined = void 0;

       /**
        * Information level logging
        *
        * @public
        * @param {String} message
        */
       public info(message: string): void {
              this._logger.info(message, this.getMetadata());
       }

       /**
        * Warning level logging
        *
        * @public
        * @param {String} message
        */
       public warn(message: string): void {
              this._logger.warn(message, this.getMetadata());
       }

       /**
        * Verbose level logging
        *
        * @public
        * @param {String} message
        */
       public verbose(message: string): void {
              this._logger.verbose(message, this.getMetadata());
       }

       /**
        * Error level logging
        *
        * @public
        * @param {Error | Any | Unknown} error
        */
       public error(error: Error | any | unknown): void {
              if (!error) {
                     return void 0;
              }

              this._logger.error(
                     typeof error.message === "string"
                            ? error.message
                            : String(error),
                     this.getMetadata(),
              );
       }

       /**
        * General debug level logging
        *
        * @public
        * @param {String} message
        */
       public debug(message: string): void {
              this._logger.debug(message, this.getMetadata());
       }

       /**
        * Updates the underlying log format function
        *
        * @public
        * @param {Format} formatter
        * @returns {LogService}
        */
       public format(formatter: any): void {
              if (this._logger) {
                     this._logger.format = formatter;
              }
       }

       /**
        * Gets the underlying metadata assigned to this logger service
        *
        * @public
        * @returns {Object}
        */
       public getMetadata(): object {
              if (!this._metacache) {
                     this._metacache = {
                            template: this._template,
                     };
              }

              return this._metacache;
       }

       /**
        * Gets/Sets the title to the provided @see String
        *
        * @public
        * @param {String} title
        * @returns {String}
        */
       public title(title?: string): string {
              if (typeof title === "string") {
                     this._title = title;
                     /** re-render the logger format template */
                     // this.format(createDefaultLogger(this._title));
              }

              return this._title;
       }

       /**
        * Creates a child @see Logger with specified metadata overrides
        *
        * @public
        * @param {String} title
        * @param {LogConstructorOptions} options
        * @returns {LogService}
        */
       public branch(
              title: string,
              options?: LogConstructorOptions,
       ): LogService {
              const metadata: any = this.getMetadata();
              const parentTemplate: any =
                     metadata?.template || appBadgeTemplate;

              /** Clone logger options exact ( Unless specified in the @see LogOptions ) from the initial injected options for this @see LogService */
              const logger: Logger = createLogger({
                     silent: (options?.level ?? this._level) === "quiet",
                     transports: this._logger?.transports.slice(0),
              });

              const logService: LogService = new LogService({
                     level: options?.level ?? this._level,
                     template: parentTemplate,
                     logger: logger,
                     title: title,
              });

              return logService;
       }
}
