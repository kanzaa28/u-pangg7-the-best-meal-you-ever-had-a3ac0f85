// The Best Meal You Ever Had — one sentence (1-200 characters) about the best meal.
// Writes the sentence to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "The nasi padang stall by the bus terminal served rendang so dark and rich my brother licked the banana leaf clean, then asked the auntie for the recipe and got handed a broom instead.";

// The gate rejects anything outside 1-200 characters: fail loudly, never silently.
function check(text: string, where: string): void {
  if (text.length < 1 || text.length > 200 || text.trim().length === 0) {
    throw new Error(`${where}: meal sentence must be 1-200 characters, got ${text.length}`);
  }
}

check(LINE, "line");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Verify what was actually written, not just what we intended to write.
check(readFileSync("/output/entry.txt", "utf8"), "entry.txt");
