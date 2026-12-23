"use strict";
console.log("before", (function () { return this; })() === undefined);
function receiver() { return this; }
console.log("after", receiver() === undefined);
console.log("again", receiver() === undefined);
