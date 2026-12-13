// The 7 a.m. mirror note.
//
// A sticky note left for a housemate who is clearly running on
// fumes. The gag leans on the "before picture" idea: the reader is
// mid-transformation, except the transformation on offer is just
// the basics nobody bothered with — a glass of water, an actual
// night of sleep, and not getting involved in other people's
// drama. The closing trio of imperatives keeps it affectionate
// rather than nagging; it sounds like something a friend would
// scrawl in marker before heading out the door.
//
// Submission gate: between 1 and 140 characters, not blank. The
// note is validated up front and nothing is written if it fails.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Two halves: the roast, then the prescription. Joined with one
// space so the final wording matches the entry exactly.
const SETUP = 'You look like the before picture in an ad for water, sleep,';
const PAYOFF =
  'and minding your own business — drink some, get some, do some.';

const MIRROR_NOTE = `${SETUP} ${PAYOFF}`;

const GATE_MIN = 1;
const GATE_MAX = 140;

function withinGate(text: string): boolean {
  return text.trim().length >= GATE_MIN && text.length <= GATE_MAX;
}

function assertSubmittable(text: string): void {
  if (!withinGate(text)) {
    throw new Error(
      `note runs ${text.length} characters; allowed range is ${GATE_MIN}-${GATE_MAX}`,
    );
  }
}

// Fixed name the grading harness looks for in the output folder.
const OUTPUT_FILENAME = 'entry.txt';

function dropEntryInto(folder: string): void {
  mkdirSync(folder, { recursive: true });
  writeFileSync(join(folder, OUTPUT_FILENAME), MIRROR_NOTE, 'utf8');
}

function resolveDestination(): string {
  // Primary destination comes from the harness; /output is the
  // conventional mount when no variable is set.
  return process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
}

function publishNote(): void {
  assertSubmittable(MIRROR_NOTE);

  const destination = resolveDestination();
  dropEntryInto(destination);

  // Mirror a copy beside the program in case grading reads the
  // repo-local output directory instead. Non-fatal if it fails.
  if (destination !== 'output') {
    try {
      dropEntryInto('output');
    } catch {
      // Ignore: the primary copy already landed.
    }
  }
}

publishNote();
