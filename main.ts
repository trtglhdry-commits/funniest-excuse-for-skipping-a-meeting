import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest excuse for skipping a meeting.
// One line, 152 characters, 154 bytes UTF-8: two beats — the setup (can't
// make your 3pm) and the twist (my own calendar booked me into a meeting
// about meetings and declined yours for me). Self-referential irony, an
// exact number, second person, and a named concrete artifact.
const LINE =
  "Sorry, I can't make your 3pm \u2014 my calendar just auto-accepted a 47-minute meeting called 'Meeting About Too Many Meetings' and it declined yours for me.";

function main(): void {
  // Gate enforcement: 1-200 characters, single line, not only whitespace,
  // no trailing newline.
  if (LINE.length < 1 || LINE.length > 200) {
    throw new Error(`line must be 1-200 characters, got ${LINE.length}`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("line must be a single line");
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
}

main();
