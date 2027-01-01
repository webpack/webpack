"use strict";

// One call alone, whose copies strict code frees as it returns: what they are
// copies of goes with them, not once a later call makes more.

const { sum } = require("./files/links");

exports.freed = () => sum({ value: 1, next: { value: 2, next: null } });
