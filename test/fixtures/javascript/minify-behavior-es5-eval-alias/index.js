// A module parse refuses this HTML comment, so the file stays a script.
<!--
var value = 1;
var run = eval;
var make = Function;
console.log(run("value"), make("return value")());
