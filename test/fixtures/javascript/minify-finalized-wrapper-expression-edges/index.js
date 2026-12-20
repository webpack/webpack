console.captureEdge = function (callback) {
	console.log("capture", callback());
};
console.checkWrapperEdges = function (flag) {
	console.log("before");
	try {
		console.log("try");
	} finally {
	}
	console.log("after-try");
	label: if (flag) console.log("then");
	else console.log("else");
	console.log("after-label");
	do console.log("do");
	while (false);
	console.log("after-do");
	(function () {
		var count = 1;
		console.captureEdge(function () {
			return count++;
		});
		return console.log("return");
	})();
	console.log("after-return");
};
console.checkWrapperEdges(true);
console.checkWrapperEdges(false);
delete console.checkWrapperEdges;
delete console.captureEdge;
