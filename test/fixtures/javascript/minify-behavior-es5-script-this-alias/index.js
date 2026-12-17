// A module parse refuses this HTML comment, so the file stays a script.
<!--
var leaked = 1;
var alias = this;
console.log(alias.leaked, (0, this).leaked);
