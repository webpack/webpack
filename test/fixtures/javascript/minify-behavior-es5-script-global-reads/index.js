// A module parse refuses this HTML comment, so the file stays a script.
<!--
var leaked = 1;
var alias = this;
var next = alias;
console.log(next.leaked, "leaked" in alias);
console.log(this["lea" + "ked"], this.hasOwnProperty("leaked"));
var key = "leaked";
console.log(this[key], Object.keys(this).indexOf("leaked") !== -1);
var found = 0;
for (var name in this) if (name === "leaked") found++;
console.log(found);
var read;
({ leaked: read } = this);
console.log(read);
