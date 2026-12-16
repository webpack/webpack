// A module parse refuses this HTML comment, so the file stays a script.
<!--
var leaked = 1;
function named() { return 2; }
console.log("leaked" in this, "named" in this, "missing" in this);
var found = 0;
for (var key in this) {
	if (key === "leaked" || key === "named") found++;
}
console.log(found);
