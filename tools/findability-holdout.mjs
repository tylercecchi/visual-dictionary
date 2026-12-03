// Held-out phrasings. Written BEFORE the jobs/aliases they exercise; never tune
// an entry or the resolver to them, or they stop measuring anything. Informational:
// the audit reports them but they cannot fail the build.
// HOLDOUT_JOBS: [phrase, acceptable entries].  GAPS: the dictionary has no answer,
// so the right result is confidence "weak" whatever ranks first.
export const HOLDOUT_JOBS = [
  ["know where to turn without staring at my phone", ["wayfinding-signage"]],
  ["read directions from a distance in sunlight", ["wayfinding-signage"]],
  ["which step is holding up the rest of the work", ["process-graph"]],
  ["see what happens next and when it will be done", ["process-graph", "time-travel-history"]],
  ["go back and see what the project was like an hour ago", ["time-travel-history"]],
  ["catch up on what i missed while i was away", ["time-travel-history"]],
  ["tell apart what i wrote from what the model wrote", ["generative-suggestion-language"]],
  ["try an ai idea without losing my version", ["generative-suggestion-language"]],
  ["too many panels on screen at the same time", ["workspace-modes", "spacing-density"]],
  ["only show the tools for the thing i selected", ["workspace-modes"]],
  ["keep an eye on five bots doing different tasks", ["presence-collaboration", "ai-interaction"]],
  ["show the ticket at the counter", ["paper-ephemera"]],
];
export const GAPS = [
  "split a restaurant bill between friends",
  "let a nurse hand over a ward at shift change",
  "compare two contracts clause by clause",
  "plan seating for a wedding",
  "teach someone to read sheet music",
  "track a parcel through customs",
  "balance a household budget",
  "book a table for six",
];
