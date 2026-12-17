// A module parse refuses this HTML comment, so the file stays a script.
<!--
var read = Math.abs;
console.log(read(-1));
var run = eval;
console.log(run());
var kept = 2;
console.log(run("kept"));
