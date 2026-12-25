// The write a helper runs takes its value where the key passed is folded.
var root = { held: {} };
function assign(target, key, value) {
	target[key] = value;
}
assign(root.held, "first", function () {
	return "called";
});
console.log(root.held.first());
