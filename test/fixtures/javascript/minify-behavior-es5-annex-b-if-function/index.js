// A module parse refuses this HTML comment, so the file stays a script.
<!--
if (false) function skipped() { return 1; }
console.log(typeof skipped);
try { console.log(skipped()); } catch (error) { console.log("throw"); }
if (true) function taken() { return 2; }
console.log(typeof taken, taken());
console.log(typeof later);
if (true) function later() { return 3; }
console.log(typeof later, later());
