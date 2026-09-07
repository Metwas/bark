"use strict";

import { Bark, dev, ndev, wdev, wterm } from "@/main";
import SonicBoom from "sonic-boom";
const bench = require("fastbench");
const bunyan = require("bunyan");
const winston = require("winston");
const fs = require("node:fs");
const pino = require("pino");

const dest = fs.createWriteStream("/dev/null");

const message =
       "\u001b[38;2;0;180;90m\u001b[0m\u001b[38;2;0;0;0m\u001b[48;2;0;180;90m INFO \u001b[0m\u001b[38;2;0;180;90m\u001b[0m";
const plog = pino(dest);

const slog = new SonicBoom({ fd: "/dev/null" });
const bulog = wdev();
const bark = new Bark({
       pipes: [ndev()],
});

const max = 100;
const blog = bunyan.createLogger({
       name: "myapp",
       streams: [
              {
                     level: "trace",
                     stream: dest,
              },
       ],
});

const chill = winston.createLogger({
       transports: [
              new winston.transports.Stream({
                     stream: fs.createWriteStream("/dev/null"),
              }),
       ],
});

const run = bench(
       [
              function Bunyan(cb: any) {
                     for (var i = 0; i < max; i++) {
                            blog.info(message);
                     }
                     setImmediate(cb);
              },
              function Winston(cb: any) {
                     for (var i = 0; i < max; i++) {
                            chill.log("info", message);
                     }
                     setImmediate(cb);
              },
              function Bark(cb: any) {
                     for (var i = 0; i < max; i++) {
                            bark.info(message);
                     }
                     setImmediate(cb);
              },
              function BarkWriter(cb: any) {
                     for (var i = 0; i < max; i++) {
                            bulog.write(message);
                     }
                     setImmediate(cb);
              },
              function Sonic(cb: any) {
                     for (var i = 0; i < max; i++) {
                            slog.write(message);
                     }
                     setImmediate(cb);
              },
              function Pino(cb: any) {
                     for (var i = 0; i < max; i++) {
                            plog.info(message);
                     }
                     setImmediate(cb);
              },
       ],
       1000,
);

run(run);
