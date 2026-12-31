"use strict";
let runs = 500;
// A number no run before wrote, as the id of a process may be: keeping its text is no leak.
exports.newEachRun = () => `${++runs}`;
