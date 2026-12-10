import { mkdirSync, writeFileSync } from "node:fs";

// The Printer Excuse Open — one line: the funniest excuse for why the
// printer never works exactly when you need it most.
const LINE = "My printer took one look at the deadline and filed for stress leave.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
