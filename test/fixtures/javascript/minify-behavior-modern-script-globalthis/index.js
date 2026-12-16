// A module parse refuses this HTML comment, so the file stays a script.
<!--
var leaked = 1;
function named() { return 2; }
console.log(globalThis.leaked, "leaked" in globalThis, globalThis.named());
