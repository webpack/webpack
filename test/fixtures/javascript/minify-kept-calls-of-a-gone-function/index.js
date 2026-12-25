(function () {
	function empty() {}
	function text() {
		return "text";
	}
	function five() {
		return 5;
	}
	/*#__PURE__*/ empty(0);
	empty(1);
	text();
	/*#__PURE__*/ text();
	five();
	var left = [1, 2];
	if (left.pop()) empty();
	else text();
	for (empty(); left.pop(); empty()) console.log(left.length);
	try {
		/*#__PURE__*/ empty(0);
	} catch (error) {
		console.log(error.name);
	}
	(function () {
		text();
		console.log(this === undefined);
	})();
	(function () {
		(function () {
			return "use strict";
		})();
		console.log(this === undefined);
	})();
	console.log("last");
})();
