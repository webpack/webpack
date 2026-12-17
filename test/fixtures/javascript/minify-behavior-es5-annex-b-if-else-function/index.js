// A module parse refuses this HTML comment, so the file stays a script.
<!--
if (false) function left() { return 1; } else function right() { return 2; }
console.log(typeof left, typeof right, right());
if (true) function kept() { return 3; } else function dropped() { return 4; }
console.log(typeof kept, typeof dropped, kept());
