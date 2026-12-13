<p align="center">
  <img src="https://codeberg.org/Geeko-IO/bark/raw/branch/main/assets/logo.png" alt="Bark logo" width="100%">
</p>

[![License][license-image]][license-url]
<br>

---

A fast, low-overhead & themeable logger for **Bun**, **Node.js** and the **browser**.

- [Benchmarks](#benchmarks)
- [Install](#install)
- [Quick start](#quick-start)
- [Pipes](#pipes)
  - [Built-in pipes](#built-in-pipes)
  - [Custom destinations](#custom-destinations)
- [Log levels](#log-levels)
  - [Global level](#global-level)
- [Themes](#themes)
  - [Built-in themes](#built-in-themes)
  - [Built-in tokens](#built-in-tokens)
  - [Custom templates and tokens](#custom-templates-and-tokens)
  - [Styles](#styles)
- [Styles](#styles)
- [Style Resolvers](#style-resolvers)
  - [TerminalResolver](#terminal-resolvers)
    - [ANSI16Resolver](#ansi16-resolver)
    - [ANSI256Resolver](#ansi256-resolver)
    - [TruecolorResolver](#truecolor-resolver)
  - [FileResolver](#file-resolver)
  - [Browser](#browser)
    - [ConsoleResolver](#console-resolver)
    - [ElementResolver](#element-resolver) 
- [API](#api)
  - [contructor(options?)](#new-barkoptions)
  - [Instance methods](#instance-methods)
  - [Writer options](#writer-options)
  - [Raw Writer](#raw-writer)
- [License](#license)


## Overview

- A single `Bark` instance can write to many **pipes** (terminal, files, console or even an HTML element), each with its own level and theme
- **Themes** use a simple templating system with string tokens & styling configuration, which is JIT optimized for fast throughput.
- For terminals, **color depth** is detected automatically (truecolor, 256 or 16 colors) and `NO_COLOR` flag is also respected
- Buffers & auto handles backpressure for high-volume output

##
##
##

## Install

This package is hosted only on JSR

```sh
bunx jsr add @geeko/bark
# or
npx jsr add @geeko/bark
```

##
##
##

## Quick start

```ts
import { Bark } from "@geeko/bark";

const log = new Bark();

log.info("Server started");
log.warn("Cache miss rate is high");
log.error("Database connection lost");
```
<p align="left">
  <img src="https://codeberg.org/Geeko-IO/bark/raw/branch/main/assets/log-eg-1.png" alt="log-eg-1" width="280">
</p>

With no options, Bark writes to stdout (or `console` in the browser) and sets levels; `info`, `warn` and `error`.

The right build is picked for your runtime through package `exports` - but you can also import directly:

```ts
import { Bark } from "@geeko/bark/bun";
import { Bark } from "@geeko/bark/node";
import { Bark } from "@geeko/bark/web";
```

##
##
##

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
| `web(options?)` | Browser | `console.* OR HTML element/document` | `info()` |

Every pipe accepts:

| Option | Type | Description |
| --- | --- | --- |
| `level` | `LogLevel` | Which levels this pipe outputs (see [Log levels](#log-levels)) |
| `theme` | `Theme` | How lines are formatted (see [Themes](#themes)) |
| `styleResolver` | `StyleResolver` | Overrides how styles are rendered (ANSI, none, and so on) |

Terminal and file pipes also accept [writer options](#writer-options).

### Custom destinations

A destination is any object with `write` and `clear` functions:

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

##
##
##

## Log levels

Bark has four levels: `error`, `warn`, `info` and `debug`. The helpers return a
bitmask that includes that level and every level more severe than it:

| Helper | Outputs |
| --- | --- |
| `error()` | error |
| `warn()` | error, warn |
| `info()` | error, warn, info |
| `verbose()` | everything

Levels are bit flags, so you can combine them yourself:

```ts
import { LogLevel } from "@geeko/bark";

term({ level: LogLevel.ERROR | LogLevel.DEBUG }); // only errors and debug
```

### Global/Instance level

`log.level()` sets a mask over **all** pipes at once. This is useful for quieting a whole app at runtime:

```ts
log.level(LogLevel.ERROR); // only errors
log.level(null);           // return to each pipe's own level
```

You can also initialize instance level for Bark with `new Bark({ level: LogLevel.ERROR })`.

##
##
##

## Themes

A theme is a template string (`$`) plus optional token definitions and styles.

### Built-in themes

```ts
import { Bark, term, basic, geeko } from "@geeko/bark";

new Bark({ pipes: [term({ theme: basic() })] }); // default: 
new Bark({ pipes: [term({ theme: geeko() })] }); // colored by level, padded + colored tag
new Bark({ pipes: [term({ theme: json() })] }); // json formatted string, e.g {level:INFO,time:14:06:27,tag:App,log:Message contains some data}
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

##
##
##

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

Colors are plain `0xRRGGBB` numbers. Use the `Colors` object for quick access to named color formats.

##
##
## 

## Style Resolvers

Style resolvers are interfaces which can format the output for the set destination(s). Style resolvers are initialized automatically during the construction of each destination in Bark, but Bark allows you to specify and override the default style resolver.

### Terminal Resolver

Bark will take any full RGB space color, text formatting and covert it to the supported terminal output. 
e.g To support ANSI 16, Bark will convert the full RGB range to match the closest range of 8 known colors.

Bark supports the various color spaces such ANSI 16, ANSI 256 & truecolor. 
For more information on ANSI, see https://en.wikipedia.org/wiki/ANSI_escape_code.

`NO_COLOR` env flag is respected, in that, Bark will not format the terminal output using any escape codes.

#### ANSI16 Resolver

```ts
import { Bark, term, Ansi16Resolver } from "@geeko/bark";

const log: Bark = new Bark({
       pipes: [
              term({
                     styleResolver: new Ansi16Resolver(),
              }),
       ],
});
```

#### ANSI256 Resolver

```ts
import { Bark, term, Ansi256Resolver } from "@geeko/bark";

const log: Bark = new Bark({
       pipes: [
              term({
                     styleResolver: new Ansi256Resolver(),
              }),
       ],
});
```

#### Truecolor Resolver

```ts
import { Bark, term, TrueColorResolver } from "@geeko/bark";

const log: Bark = new Bark({
       pipes: [
              term({
                     styleResolver: new TrueColorResolver(),
              }),
       ],
});
```

### File Resolver

For now the File resolver is a basic raw passthrough of the data to the destination(s).

```ts
import { Bark, term, FileResolver } from "@geeko/bark";

const log: Bark = new Bark({
       pipes: [
              term({
                     styleResolver: new FileResolver(),
              }),
       ],
});
```

### Browser

Resolvers mentioned below are specific to browser based environments. When importing `@geeko/bark` the correct imported destinations and resolvers will be available, but if this fails, you can manually import Bark as follows:

```ts
import { Bark } from "@geeko/bark/web";
```

#### Console Resolver

Console resolver is based off the web console API and converts the styling to support what the web console expects.
e.g console.log("%cHello%c", "color: #ffffff", ""); In this example Web console styles the text after each '%c' and the arguments should match that the amount/index of these tokens are specified. Bark will format this automatically from the set styling & templates, whilst still maintaining JIT optimizations.

```ts
import { Bark, web, ConsoleResolver } from "@geeko/bark";

const log: Bark = new Bark({
       pipes: [
              web({
                     styleResolver: new ConsoleResolver(),
              }),
       ],
});
```

#### Element Resolver

Element resolver outputs log entries as HTML elements. Whilst using this resolver in conjuction with the 'web' destination, you can specify the element container by the 'selector' option and Bark will create, apply css styling and append each log entry efficiently.

```ts
import { Bark, web, ElementResolver } from "@geeko/bark";

const log: Bark = new Bark({
       pipes: [
              web({
                     selector: "#log-container", // OR .log-container css selector supported as well
                     styleResolver: new ElementResolver(),
              }),
       ],
});

// example log
// <span style='color:#ffffff'>App</span> <span style='color:#ffffff'>14:12:18</span> <span style='color:#ffffff'>Server started</span><br />
```

##
##
##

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
| `info(msg)`, `warn(msg)`, `error(msg)`, `debug(msg)` | Write a log line |
| `pipe(pipe \| pipe[])` | Attach one or more pipes |
| `pipes()` | List attached pipes |
| `level(level?)` | Get or set the global level (`null` resets it) |
| `tag(tag?)` | Get or set the `{{tag}}` value |
| `clear()` | Clear every destination |

### Writer options

`term()`, `file()` and the lower-level `wterm()` / `wfile()` accept:

| Option | Default | Description |
| --- | --- | --- |
| `$` | stdout | File path or file descriptor |
| `highWaterMark` | `65536` | Buffer size in bytes before backpressure is signalled |
| `periodicFlush` | `0` (off) | Flush the buffer every _n_ milliseconds |
| `minLength` | `0` | Minimum buffered bytes before a write is triggered |
| `maxWrite` | `16384` | Maximum bytes per write chunk |
| `mode` | `FileWriteMode.APPEND` | `APPEND` or `WRITE` (truncate) for files |

### Raw Writer
You can use the raw writer which skips templates and styling all together if raw performance is a requirement. Below is a quick setup for a default stdout writer:

```ts
import { wterm, Destination } from "@geeko/bark";

const writer: Destination = wterm();
writer.write('Hello World!');
```

## Benchmarks

Benchmarks against pino, sonic-boom, bunyan and winston live in [`benchmark/`](benchmark/):
All tests below were configured with out of the box settings and recommendations including setting async. Destinations all set to dev/null and run using Bun and no styling was set for any of loggers.

In all tests Bark out performs all other loggers, for large payloads we can see > 3x improvements over pino and over > 30x for Winston and Bunyan.

Bark.info('Hello World!') * 1000

<p align="left">
  <img src="https://codeberg.org/Geeko-IO/bark/raw/branch/main/benchmark/assets/bench_sm*1000.png" alt="Bench*1000" width="580">
</p>

Bark.info('Hello World!') * 10000

<p align="left">
  <img src="https://codeberg.org/Geeko-IO/bark/raw/branch/main/benchmark/assets/bench_sm*10000.png" alt="Bench*10000" width="580">
</p>

Bark.info('Hello World!') * 100000

<p align="left">
  <img src="https://codeberg.org/Geeko-IO/bark/raw/branch/main/benchmark/assets/bench_sm*100000.png" alt="Bench*100000" width="580">
</p>

With Styling (Bark.info('Hello World!') * 10000) 

<p align="left">
  <img src="https://codeberg.org/Geeko-IO/bark/raw/branch/main/benchmark/assets/bench_g*10000.png" alt="Bench*10000" width="580">
</p>

As you can see, even with styling only applied to Bark, it hadn't make an impact on Bark's performance and still out performed all other loggers due to JIT optimizations - For reference, the styling output from Bark in this test would look like this:

<p align="left">
  <img src="https://codeberg.org/Geeko-IO/bark/raw/branch/main/benchmark/assets/geeko_example.png" alt="Geeko log example" width="280">
</p>

### Run benchmarks yourself (Requires Hyperfine)
```sh
cd benchmark
bun install

bun run "bench*1000"
# OR
bun run "bench*10000"
# OR
bun run "bench*100000"
```

##
##
##

## License

[GPL-2.0-only](LICENSE) © Metwas

[license-url]: LICENSE
[license-image]: https://img.shields.io/badge/License-GPL--2.0-blue
