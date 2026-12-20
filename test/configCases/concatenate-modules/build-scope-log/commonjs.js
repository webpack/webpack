"use strict";

// a body concatenated wrapped: its free `Math` stays the global one, not
// the local `Math` another module declares
const max = Math.max;

module.exports = { max: max(1, 2) };
