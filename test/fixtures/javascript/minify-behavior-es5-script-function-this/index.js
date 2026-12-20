// A module parse refuses this HTML comment, so the file stays a script.
<!--
var leaked = 1;
function read() { return this.leaked; }
function has() { return "leaked" in this; }
function from(object) { return object.leaked; }
console.log(read(), has(), read.call(this), read.apply(this), read.bind(this)());
console.log(from(this));
