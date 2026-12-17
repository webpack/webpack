// A module parse refuses this HTML comment, so the file stays a script.
<!--
var leaked = 1;
var other = 2;
console.log(this.leaked, leaked, this.other, other);
leaked = 3;
console.log(this.leaked, leaked);
