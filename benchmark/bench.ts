import { Bark, type Destination, ndev, nostyle, wdev } from "../lib/main.ts";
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
       pipes: [
              ndev({
                     theme: nostyle("{{log}}"),
              }),
       ],
});

const writer: Destination = wdev();

const iterations: number = Number(process.argv[3] ?? 1_000_000);
const target: string | undefined = process.argv[2];
const message: string = "Hello World!";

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
