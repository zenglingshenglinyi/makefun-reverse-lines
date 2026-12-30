import { readFileSync } from "node:fs";

// Reverse the lines of a text file, writing the result to stdout.
// Lines are separated by "\n" (U+000A). A carriage return inside a line
// is part of that line's content and is preserved. Working on raw bytes
// keeps every line's characters exactly as they were in the input.
const data = readFileSync(process.argv[2]);

if (data.length > 0) {
  // Collect each line as a byte range, excluding its "\n" separator.
  // A trailing "\n" terminates the last line instead of starting a new
  // empty one, so no extra line is added when the file ends with "\n".
  const lines = [];
  let start = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i] === 0x0a) {
      lines.push(data.subarray(start, i));
      start = i + 1;
    }
  }
  if (start < data.length) {
    lines.push(data.subarray(start));
  }

  // Output is the lines in reverse order, each followed by "\n".
  // Its length equals the input length when the input ends with "\n",
  // and is one byte longer otherwise (the final newline is added).
  const endsWithNewline = data[data.length - 1] === 0x0a;
  const out = Buffer.alloc(data.length + (endsWithNewline ? 0 : 1));
  let pos = 0;
  for (let i = lines.length - 1; i >= 0; i--) {
    pos += lines[i].copy(out, pos);
    out[pos++] = 0x0a;
  }
  process.stdout.write(out);
}
