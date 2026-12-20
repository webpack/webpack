// A module parse refuses this HTML comment, so the file stays a script.
<!--
var leaked = 1;
console.log(this[`leaked`], Reflect.get(this, "leaked"));
var { leaked: read } = this;
console.log(read);
var templated = 3;
console.log(this[`templated`]);
