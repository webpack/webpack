// A module parse refuses this HTML comment, so the file stays a script.
<!--
var value = 1;
console.log((0, eval)("value"));
value = 2;
console.log((0, eval)("value"));
