(function () {
	function mutable() { return 0; }
	mutable = function () { return "0"; };
	console.log("mutable", mutable() === 0);
	(function () {
		function pinned() { return 0; }
		eval("pinned = function () { return '0'; }");
		console.log("eval", pinned() === 0);
	})();
	const record = {
		get numeric() {
			console.log("callee");
			return function () { console.log("call"); return "0"; };
		}
	};
	console.log("member", record.numeric() === 0);
})();
