// logger.ts
//
// Bun-native Sonic Boom-style buffered writer.
// Uses a raw file descriptor and Bun.write().
//
// Run:
//   bun run logger.ts
//
// Output:
//   ./app.log
//
import { Writer } from "../../lib/interfaces/Writer";

const encoder = new TextEncoder();

interface LoggerOptions {
       path: string;
       minLength?: number;
       maxWrite?: number;
       highWaterMark?: number;
       periodicFlush?: number;
}

export class BunWriter {
       private fd: number;

       // Pending chunks waiting to be written.
       private bufs: string[] = [];

       // The chunk currently being written.
       private writingBuf = "";

       private writing = false;
       private len = 0;

       private minLength: number;
       private maxWrite: number;
       private highWaterMark: number;
       private _writer: Bun.Writer;

       private flushTimer?: Timer;

       constructor(options?: LoggerOptions) {
              this.minLength = options?.minLength ?? 16 * 1024;
              this.maxWrite = options?.maxWrite ?? 16 * 1024;
              this.highWaterMark = options?.highWaterMark ?? 64 * 1024;

              this.fd = Bun.file(options?.path ?? "/dev/null", "a");

              if (options?.periodicFlush) {
                     this.flushTimer = setInterval(() => {
                            this.flush();
                     }, options.periodicFlush);

                     this.flushTimer.unref();
              }
       }

       /**
        * Add data to the pending buffer.
        */
       write(data: string): boolean {
              const len = this.len + data.length;
              const bufs = this.bufs;

              // Append to the last chunk if it still fits.
              if (
                     bufs.length === 0 ||
                     bufs[bufs.length - 1].length + data.length > this.maxWrite
              ) {
                     bufs.push(data);
              } else {
                     bufs[bufs.length - 1] += data;
              }

              this.len = len;
              // Start writing once the minimum batch size is reached.
              if (!this.writing && this.len >= this.minLength) {
                     this.actualWrite();
              }
              // false = backpressure
              return this.len < this.highWaterMark;
       }

       /**
        * Explicitly flush pending data.
        */
       flush(): void {
              if (this.writing) {
                     return;
              }

              if (this.bufs.length === 0) {
                     return;
              }

              this.actualWrite();
       }

       /**
        * Move one pending chunk into the active writing buffer.
        */
       private actualWrite(): void {
              if (this.writing) {
                     return;
              }

              this.writing = true;

              this.writingBuf = this.bufs.shift()!;

              this.writeCurrent();
       }

       /**
        * Write the active buffer.
        */
       private writeCurrent(): void {
              if (!this.writingBuf) {
                     this.finishWrite();
                     return;
              }

              const buffer = Buffer.from(this.writingBuf);

              Bun.write(this.fd, buffer)
                     .then((written) => {
                            if (written <= 0) {
                                   this.writing = false;
                                   return;
                            }

                            // Bun.write() returns bytes written.
                            //
                            // We need to account for the fact that
                            // the string length and byte length aren't
                            // necessarily identical for UTF-8.
                            const writtenString = buffer
                                   .subarray(0, written)
                                   .toString();

                            this.writingBuf = this.writingBuf.slice(
                                   writtenString.length,
                            );

                            this.len -= writtenString.length;
                            // Partial write.
                            if (this.writingBuf.length > 0) {
                                   this.writeCurrent();
                                   return;
                            }

                            this.finishWrite();
                     })
                     .catch((err) => {
                            this.writing = false;
                     });
       }

       /**
        * Current write finished.
        */
       private finishWrite(): void {
              this.writingBuf = "";

              // More pending data?
              if (this.bufs.length > 0) {
                     this.writingBuf = this.bufs.shift()!;
                     this.writeCurrent();
                     return;
              }

              this.writing = false;
       }

       /**
        * Wait until everything has been written.
        */
       async flushAsync(): Promise<void> {
              this.flush();

              while (this.writing || this.bufs.length > 0) {
                     await Bun.sleep(0);
              }
       }

       /**
        * Close the writer after flushing.
        */
       async end(): Promise<void> {
              if (this.flushTimer) {
                     clearInterval(this.flushTimer);
              }

              await this.flushAsync();

              Bun.close(this.fd);
       }
}

// ---------------------------------------------------------
// Logger
// ---------------------------------------------------------

interface LogObject {
       [key: string]: unknown;
}

export class Logger {
       private writer: BunWriter;

       constructor(path: string) {
              this.writer = new BunWriter({
                     path,
                     minLength: 16 * 1024,
                     maxWrite: 16 * 1024,
                     highWaterMark: 1024 * 1024,
                     periodicFlush: 1000 / 60,
              });
       }

       private timestamp(): string {
              return new Date().toISOString();
       }

       private write(level: string, message: string, fields?: LogObject): void {
              let line = `{"time":"${this.timestamp()}","level":"${level}","msg":${JSON.stringify(message)}`;

              if (fields) {
                     for (const [key, value] of Object.entries(fields)) {
                            line += `,"${key}":${JSON.stringify(value)}`;
                     }
              }

              line += "}\n";

              this.writer.write(line);
       }

       info(message: string, fields?: LogObject): void {
              this.write("info", message, fields);
       }

       warn(message: string, fields?: LogObject): void {
              this.write("warn", message, fields);
       }

       error(message: string, fields?: LogObject): void {
              this.write("error", message, fields);
       }

       debug(message: string, fields?: LogObject): void {
              this.write("debug", message, fields);
       }

       async flush(): Promise<void> {
              await this.writer.flushAsync();
       }

       async end(): Promise<void> {
              await this.writer.end();
       }
}

// ---------------------------------------------------------
// Example
// ---------------------------------------------------------

const ulog = new Writer({ destination: process.stdout.fd });

for (let i = 0; i < 1000; ++i) {
       ulog.write(i + " Error log, please investigate and fix! 🚀\n");
}

process.on("beforeExit", () => {
       ulog.flush();
});
