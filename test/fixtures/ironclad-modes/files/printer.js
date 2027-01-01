"use strict";

// Nothing that runs prints, so no part of this is in the program.
console.log("the printer is loaded");

module.exports.print = (words) => eval(`[${words.list.join()}]`);
