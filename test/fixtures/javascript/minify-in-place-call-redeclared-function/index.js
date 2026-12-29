function guarded(item) {
	try {
		(function () {
			var read = item;
			if (item) console.log("" + read, item, item);
			function read() {}
		})();
		console.log("after");
	} catch (error) {
		console.log(error);
	}
}
guarded(1);
guarded(0);
function scoped(item) {
	let outer = item;
	{
		let outer = 1;
		(function () {
			function read() {}
			for (var read = 0; read < item; read++) console.log(read);
		})();
		console.log(() => outer);
	}
	console.log(outer, outer);
}
scoped(2);
scoped(3);
function held(item) {
	(function () {
		var read = item;
		if (item) console.log("" + read, item, item);
		function read() {}
	})();
	console.log("after");
}
held(1);
held(0);
(function () {
	var read = 1;
	if (globalThis.missing) read = 2;
	console.log("" + read, read);
	function read() {}
})();
