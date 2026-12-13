(() => {
	function* gen(label) {
		console.log(label);
		yield 1;
	}
	const api = { h() {}, H: function () {} };
	var annotated = /*#__PURE__*/ api.h(...gen("a"));
	api.H(...gen("b"));
	const other = {
		log(value) {
			console.log(value);
		},
		*steps() {
			yield 2;
		},
		async later() {
			return 3;
		}
	};
	other.log(1);
	console.log([...other.steps()]);
	other.later().then(console.log);
	const kept = {
		run() {
			return this;
		},
		go() {}
	};
	kept.run();
	kept.go();
})();
