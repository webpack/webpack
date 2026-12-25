// An operator nobody reads goes with the call it converts: what the call was
// passed must not take its place.
const names = [];
const big = () => {
	names.push("big");
	return BigInt(1);
};
function attempt(run) {
	try {
		run();
		names.push("none");
	} catch (error) {
		names.push(error.name);
	}
}
attempt(() => {
	+(function (first) { return first; })(1, big());
});
attempt(() => {
	names.push("before"), +(function (first) { return first; })(1, big());
});
attempt(() => {
	+(function () { return big(); })();
});
attempt(() => {
	-(function () { return 1; })(Symbol("passed"));
});
console.log(names.join());
