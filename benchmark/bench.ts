import {
       Bark,
       basic,
       debug,
       type Destination,
       info,
       json,
       ndev,
       term,
       wdev,
} from "../lib/main.ts";
import SonicBoom from "sonic-boom";
import winston from "winston";
import bunyan from "bunyan";
import fs from "node:fs";
import pino from "pino";

const dest = fs.createWriteStream("/dev/null");
const slog = new SonicBoom({ fd: "/dev/null" });
const plog = pino(pino.destination({ sync: false }));

const blog = bunyan.createLogger({
       name: "bench",
       streams: [{ level: "trace", stream: dest }],
});

const wlog = winston.createLogger({
       transports: [new winston.transports.Stream({ stream: dest })],
});

const bark: Bark = new Bark({
       pipes: [ndev()],
});

const writer: Destination = wdev();

const iterations: number = Number(process.argv[3] ?? 1_000_000);
const target: string | undefined = process.argv[2];
const large_message: string = `
Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis
nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.

Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
culpa qui officia deserunt mollit anim id est laborum.

${"0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz ".repeat(100)}
`;
const short_message: string = "Hello World!";
const message: string = short_message;

switch (target) {
       case "bark":
              for (let i = 0; i < iterations; i++) {
                     bark.info(message);
              }
              break;

       case "bark_writer":
              for (let i = 0; i < iterations; i++) {
                     writer.write(message);
              }
              break;

       case "pino":
              for (let i = 0; i < iterations; i++) {
                     plog.info(message);
              }
              break;

       case "sonic":
              for (let i = 0; i < iterations; i++) {
                     slog.write(message);
              }
              break;

       case "bunyan":
              for (let i = 0; i < iterations; i++) {
                     blog.info(message);
              }
              break;

       case "winston":
              for (let i = 0; i < iterations; i++) {
                     wlog.log("info", message);
              }
              break;
       default:
              throw new Error(`Unknown benchmark: ${target}`);
}
