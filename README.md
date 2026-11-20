# Bark

[![License][license-image]][license-url]
[![Downloads][downloads-image]][downloads-url]

A fast, themeable logger for **Bun**, **Node.js** and the **browser**.

Bark compiles each log level into a dedicated function when you configure it. Calling
`log.info()` does no template parsing, no level checks and no theme lookups. It just
writes a string that has already been built.

- One `Bark` instance can write to many **pipes** (terminal, files, browser console), each with its own level and theme
- **Themes** use template strings with `{{tokens}}`, plus colors, padding, bold, italic and underline per level
- **Color depth is detected** automatically (truecolor, 256 or 16 colors) and `NO_COLOR` is respected
- File pipes strip styling, so your log files stay plain text
- Buffered writers handle backpressure for high-volume output

## Install

```sh
bun add @geeko/bark
# or
npm install @geeko/bark
```

The right build is picked for your runtime through package `exports`. You can also import one directly:

```ts
import { Bark } from "@geeko/bark/bun";
import { Bark } from "@geeko/bark/node";
import { Bark } from "@geeko/bark/web";
```

## Quick start

```ts
import { Bark } from "@geeko/bark";

const log = new Bark();

log.info("Server started");
log.warn("Cache miss rate is high");
log.error("Database connection lost");
```

```
App 14:02:11 Server started
App 14:02:11 Cache miss rate is high
App 14:02:11 Database connection lost
```

With no options, Bark writes to stdout (or `console` in the browser) and shows `info`, `warn` and `error`.

## Pipes

A **pipe** connects the logger to a destination. Pass as many as you need:

```ts
import { Bark, term, file, debug, error } from "@geeko/bark";

const log = new Bark({
       pipes: [
              term({ level: debug() }),               // everything in the terminal
              file("app.log"),                        // info, warn, error to a file
              file({ $: "errors.log", level: error() }), // errors only
       ],
});
```

You can also add pipes later with `log.pipe(pipe)` or `log.pipe([a, b])`.

### Built-in pipes

| Function | Runtime | Destination | Default level |
| --- | --- | --- | --- |
| `term(options?)` | Bun, Node | stdout (or stderr with `{ stderr: true }`) with colors | `info()` |
| `file(pathOrOptions)` | Bun, Node | A file on disk, plain text | `info()` |
| `dev(options?)` | Bun, Node | stdout | `debug()` |
| `ndev(options?)` | Bun, Node | `/dev/null`, useful for benchmarks | `debug()` |
| `web(options?)` | Browser | `console.*` | `info()` |

Every pipe accepts:

| Option | Type | Description |
| --- | --- | --- |
| `level` | `LogLevel` | Which levels this pipe outputs (see [Log levels](#log-levels)) |
| `theme` | `Theme` | How lines are formatted (see [Themes](#themes)) |
| `styleResolver` | `StyleResolver` | Overrides how styles are rendered (ANSI, none, and so on) |

Terminal and file pipes also accept [writer options](#writer-options).

### Custom destinations

A destination is any object with `write` and `clear`:

```ts
import { Bark, FileResolver, info, type Destination, type Pipe } from "@geeko/bark";

const lines: string[] = [];

const memory: Destination = {
       write: (data) => void lines.push(data),
       clear: () => void (lines.length = 0),
};

const log = new Bark({
       pipes: [{ destination: memory, level: info(), styleResolver: new FileResolver() }],
});
```

## Log levels

Bark has five levels: `error`, `warn`, `info`, `verbose` and `debug`. The helpers return a
bitmask that includes that level and every level more severe than it:

| Helper | Outputs |
| --- | --- |
| `error()` | error |
| `warn()` | error, warn |
| `info()` | error, warn, info |
| `verbose()` | error, warn, info, verbose |
| `debug()` | everything |

Levels are bit flags, so you can combine them yourself:

```ts
import { LogLevel } from "@geeko/bark";

term({ level: LogLevel.ERROR | LogLevel.DEBUG }); // only errors and debug
```

### Global level

`log.level()` sets a mask over **all** pipes at once. This is useful for quieting a whole app at runtime:

```ts
log.level(LogLevel.ERROR); // only errors, wherever they would have gone
log.level(null);           // return to each pipe's own level
```

You can also set it up front with `new Bark({ level: LogLevel.ERROR })`.

## Themes

A theme is a template string (`$`) plus optional token definitions and styles.

### Built-in themes

```ts
import { Bark, term, basic, geeko } from "@geeko/bark";

new Bark({ pipes: [term({ theme: basic() })] }); // default: 
new Bark({ pipes: [term({ theme: geeko() })] }); // colored by level, padded + colored tag
```

### Built-in tokens

| Token | Value |
| --- | --- |
| `{{log}}` | The message passed to `log.info(...)` and the other level methods |
| `{{time}}` | Current local time, `HH:MM:SS` |
| `{{tag}}` | The logger's tag, `"App"` by default (see `log.tag()`) |

### Custom templates and tokens

Any `{{name}}` in the template looks for a matching key on the theme:

```ts
import { Bark, term, datetime, Colors } from "@geeko/bark";

const log = new Bark({
       pipes: [
              term({
                     theme: {
                            $: "[{{tag}}] {{when}} pid={{pid}} user={{user}} {{log}}",

                            // static value, baked in when the logger is configured
                            pid: { value: process.pid },

                            // read from an environment variable once
                            user: { key: "USER", value: { from: "env" } },

                            // dynamic: called on every log line
                            when: { value: datetime, dynamic: true },
                     },
              }),
       ],
});
```

A token's `value` can be:

| Value | Behaviour |
| --- | --- |
| `string` / `number` | Inserted as-is |
| `(ctx) => string` | Called **once** at compile time, or on **every log** if `dynamic: true` |
| `{ from: "env" }` | Reads `process.env[key]` |
| `{ from: "arg" }` | The argument passed to the log method (this is how `{{log}}` works) |

Time helpers you can use as dynamic tokens: `time`, `date`, `datetime`, `timestamp`.

### Styles

Styles can be set per level, either for the whole line (`$style`) or for a single token (`style`):

```ts
import { Colors, rgb } from "@geeko/bark";

const theme = {
       $: "{{tag}} {{log}}",

       // default style for every token
       $style: {
              info:  { fg: Colors.brightWhite },
              warn:  { fg: Colors.brightYellow },
              error: { fg: Colors.brightRed, bold: true },
       },

       // the tag gets its own badge look
       tag: {
              style: {
                     info:  { bg: Colors.brightGreen, fg: Colors.black, padding: 1 },
                     error: { bg: rgb(200, 0, 0),     fg: Colors.white, padding: 1 },
              },
       },
};
```

| Style property | Type | Description |
| --- | --- | --- |
| `fg` | `number` | Foreground color as `0xRRGGBB` |
| `bg` | `number` | Background color as `0xRRGGBB` |
| `bold` / `italic` / `underline` | `boolean` | Text decoration |
| `padding` | `number` | Spaces added on both sides of the token |

Colors are plain `0xRRGGBB` numbers. Use the `Colors` palette, `rgb(r, g, b)` or `HSV_HEX(h, s, v)`.
They are converted to the best format your terminal supports.

## Writer options

`term()`, `file()` and the lower-level `wterm()` / `wfile()` accept:

| Option | Default | Description |
| --- | --- | --- |
| `$` | stdout | File path or file descriptor |
| `highWaterMark` | `65536` | Buffer size in bytes before backpressure is signalled |
| `periodicFlush` | `0` (off) | Flush the buffer every _n_ milliseconds |
| `minLength` | `0` | Minimum buffered bytes before a write is triggered |
| `maxWrite` | `16384` | Maximum bytes per write chunk |
| `mode` | `FileWriteMode.APPEND` | `APPEND` or `WRITE` (truncate) for files |

Output is buffered. If you need everything written before the process exits, flush the destination yourself:

```ts
import type { BufferedDestination } from "@geeko/bark";

for (const pipe of log.pipes()) {
       (pipe.destination as BufferedDestination).flush?.();
}
```

## API

### `new Bark(options?)`

| Option | Type | Description |
| --- | --- | --- |
| `pipes` | `Pipe[]` | Destinations. Defaults to a terminal pipe on Bun/Node and `console` in the browser |
| `level` | `LogLevel` | Global level mask over all pipes |
| `compiler` | `(logger) => LogCompileProvider` | Replaces the default JIT compiler |

### Instance methods

| Method | Description |
| --- | --- |
| `info(msg)`, `warn(msg)`, `error(msg)`, `verbose(msg)`, `debug(msg)` | Write a log line |
| `pipe(pipe \| pipe[])` | Attach one or more pipes |
| `pipes()` | List attached pipes |
| `level(level?)` | Get or set the global level (`null` resets it) |
| `tag(tag?)` | Get or set the `{{tag}}` value |
| `clear()` | Clear every destination |

## Benchmarks

Benchmarks against pino, sonic-boom, bunyan and winston live in [`benchmark/`](benchmark/):

```sh
cd benchmark
bun install
bun run "bench*10000"   # requires hyperfine
```

## License

[GPL-2.0-only](LICENSE) © Metwas

[license-url]: LICENSE
[license-image]: https://img.shields.io/badge/License-GPL--2.0-blue
[downloads-image]: https://img.shields.io/npm/dm/%40geeko%2Fbark
[downloads-url]: https://npm-stat.com/charts.html?package=@geeko/bark
