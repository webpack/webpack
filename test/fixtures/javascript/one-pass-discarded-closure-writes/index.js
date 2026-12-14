function spreadClosure() {
	let value = "kept";
	({ ...function () { value = "lost"; } });
	return value;
}
function prototypeClosure() {
	let value = "kept";
	({ ...{ __proto__: function () { value = "lost"; } } });
	return value;
}
function liveClosure(run) {
	let value = "before";
	const change = () => { value = "after"; };
	({ ...function () { value = "lost"; } });
	run(change);
	return value;
}
function evaluatedClosure() {
	let value = "before";
	({ ...(() => { value = "after"; return {}; })() });
	return value;
}
console.saved = change => change();
console.log(spreadClosure(), prototypeClosure(), liveClosure(console.saved), evaluatedClosure());
