// A module parse refuses this HTML comment, so the file stays a script.
<!--
var leaked = 1;
console.log(Reflect.ownKeys(this).indexOf("leaked") !== -1);
