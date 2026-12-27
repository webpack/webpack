function visible() {}
console.log(visible === visible);
function run(value) {
	function visible() {}
	value &&
		visible(console.log(this.label, arguments.length, new.target === void 0));
	return value;
}
console.log(run.call({ label: "owner" }, 2), run(0));
