// A module parse refuses this HTML comment, so the file stays a script.
<!--
var shared = 1;
function read(shared) {
	return shared + 1;
}
console.log(this.shared, read(2));
