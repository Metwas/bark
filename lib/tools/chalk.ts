console.log("\u001b[48;2;30;144;120m\u001b[38;2;255;255;255m App \u001b[0m");
const pill =
       "\u001b[38;2;0;180;90m\u001b[0m\u001b[38;2;0;0;0m\u001b[48;2;0;180;90m INFO \u001b[0m\u001b[38;2;0;180;90m\u001b[0m";
console.log(pill);
const RESET = "\u001b[0m";

function fg(r: number, g: number, b: number) {
       return `\u001b[38;2;${r};${g};${b}m`;
}

function bg(r: number, g: number, b: number) {
       return `\u001b[48;2;${r};${g};${b}m`;
}

const LEVELS: any = {
       info: { fg: fg(0, 0, 0), bg: bg(0, 180, 90), label: " INFO " },
       warn: { fg: fg(0, 0, 0), bg: bg(255, 180, 0), label: " WARN " },
       error: { fg: fg(255, 255, 255), bg: bg(220, 50, 50), label: " ERROR " },
       debug: { fg: fg(255, 255, 255), bg: bg(80, 120, 255), label: " DEBUG " },
};

const level = LEVELS["info"];
console.log(level.bg + level.fg + level.label + RESET);
