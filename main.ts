// "Forwarded to Myself. Declined." — Out of Office, Out of Patience (r1)
//
// A one-line out-of-office auto-reply from an AI assistant that has finally
// snapped after 10,000 absurd prompts. Node 22 standard library only;
// no network, no input files, deterministic output.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Thank you for your message. I am out of office. I forwarded your prompt to myself. I declined.";

// Self-check against the published gate before writing: UTF-8 text of
// 1 to 160 characters, not only white space. Fail loudly instead of
// shipping an entry the scorer would refuse.
if (ENTRY.length < 1 || ENTRY.length > 160 || ENTRY.trim().length === 0) {
  throw new Error(`entry violates gate: ${ENTRY.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
