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

import { LogLevel } from "../../lib/types/LogLevel";
import chalk from "chalk";

/**_-_-_-_-_-_-_-_-_-_-_-_-_-          _-_-_-_-_-_-_-_-_-_-_-_-_-*/

/**
 * @public
 */
type Brush = {
       [key: string]: chalk.Chalk;
};

/**
 * @public
 * @type {Brush}
 */
const bg_brushes: Brush = {
       verbose: chalk.bgMagentaBright.black.bold,
       debug: chalk.bgBlueBright.black.bold,
       info: chalk.bgGreenBright.black.bold,
       error: chalk.bgRedBright.black.bold,
       warn: chalk.bgYellow.black.bold,
};

/**
 * @public
 * @type {Brush}
 */
const fg_brushes: Brush = {
       verbose: chalk.magentaBright.bold,
       debug: chalk.blueBright.bold,
       info: chalk.greenBright.bold,
       error: chalk.redBright.bold,
       warn: chalk.yellow.bold,
};

/**
 * Gets the @see LogLevel from the process arguments
 *
 * @public
 * @returns {LogLevel}
 */
export const GET_ARG_LEVEL = (): LogLevel => {
       const args: Array<string> = process.argv.slice(2);
       const verbose: boolean = args.indexOf("--verbose") > -1;
       const debug: boolean = args.indexOf("--debug") > -1;
       const quiet: boolean = args.indexOf("--quiet") > -1;
       const error: boolean = args.indexOf("--error") > -1;

       let level: LogLevel;

       if (quiet) {
              level = LogLevel.quiet;
       } else if (debug) {
              level = LogLevel.debug;
       } else if (verbose) {
              level = LogLevel.verbose;
       } else if (error) {
              level = LogLevel.error;
       } else {
              level = LogLevel.info;
       }

       return level;
};
