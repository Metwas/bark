"use strict";

import SonicBoom from "sonic-boom";

const bench = require("fastbench");
const bunyan = require("bunyan");
const winston = require("winston");
const fs = require("node:fs");
const pino = require("pino");
const geeko = require("@geeko/log");
const { BunWriter, Logger } = require("./bun.log");
const { Writer } = require("../../lib/interfaces/Writer");
const dest = fs.createWriteStream("/dev/null");
const plog = pino(dest);
process.env.DEBUG = "dlog";
const debug = require("debug");
const dlog = debug("dlog");
dlog.log = function (s: any) {
       dest.write(s);
};

const slog = new SonicBoom({ fd: "/dev/null" });
const glog = new geeko.LogService();
const ulog = new BunWriter();
const bulog = new Writer({ destination: "/dev/null" });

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
              function benchBunyan(cb: any) {
                     for (var i = 0; i < max; i++) {
                            blog.info("hello world");
                     }
                     setImmediate(cb);
              },
              function benchWinston(cb: any) {
                     for (var i = 0; i < max; i++) {
                            chill.log("info", "hello world");
                     }
                     setImmediate(cb);
              },
              function benchNun(cb: any) {
                     for (var i = 0; i < max; i++) {
                            bulog.write("hello world");
                     }
                     setImmediate(cb);
              },
              function benchBun(cb: any) {
                     for (var i = 0; i < max; i++) {
                            ulog.write("hello world");
                     }
                     setImmediate(cb);
              },
              function benchGeeko(cb: any) {
                     for (var i = 0; i < max; i++) {
                            glog.info("hello world");
                     }
                     setImmediate(cb);
              },
              function benchSonic(cb: any) {
                     for (var i = 0; i < max; i++) {
                            slog.write("hello world");
                     }
                     setImmediate(cb);
              },
              function benchDebug(cb: any) {
                     for (var i = 0; i < max; i++) {
                            dlog("hello world");
                     }
                     setImmediate(cb);
              },
              function benchPino(cb: any) {
                     for (var i = 0; i < max; i++) {
                            plog.info("hello world");
                     }
                     setImmediate(cb);
              },
       ],
       10000,
);

run(run);
