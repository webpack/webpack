(function () {
	var g;
	for (let i = 0; i < 2; i++) {
		var f = function () {
			return i;
		};
		if (i == 0) g = () => f();
	}
	console.log(g());
})();
(function () {
	var gs = [];
	for (const s of ["a", "b"]) {
		var f = function () {
			return s;
		};
		gs.push(() => f());
	}
	console.log(gs.map((g) => g()).join());
})();
(function () {
	var gs = [];
	var n = 0;
	while (n < 2) {
		let s = n++;
		var f = function () {
			return s;
		};
		gs.push(() => f());
	}
	console.log(gs.map((g) => g()).join());
})();
