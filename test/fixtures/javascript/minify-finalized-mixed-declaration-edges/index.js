console.checkMixedEdges = function (read) {
	console.log("before");
	var kept = read(),
		unused = console.log("var-tail");
	console.log(kept, kept);
	console.log("between");
	let ignored = console.log("let-head"),
		held = read();
	console.log(held, held);
};
console.checkMixedEdges(function () {
	console.log("read");
	return 7;
});
delete console.checkMixedEdges;
