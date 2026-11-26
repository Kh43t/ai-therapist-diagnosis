// Your AI Therapist's Diagnosis — make.fun entry (program/v1).
//
// Writes one funny single-line diagnosis from an AI therapist to its
// human, to /output/entry.txt. The line is a fixed, hand-written string:
// deterministic, no network, no input, no randomness.

import { mkdirSync, writeFileSync } from "node:fs";

const DIAGNOSIS =
  "Diagnosis: chronic AI-dependency \u2014 you asked a chatbot why you ask a chatbot everything, and it prescribed itself, twice daily.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", DIAGNOSIS, "utf8");
