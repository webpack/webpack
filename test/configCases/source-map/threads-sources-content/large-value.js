"use strict";

// Characters JSON escapes, repeated past the size that sends a map to a thread
module.exports = `"quoted"\\\n ${"x".repeat(64)}`.repeat(5000);
