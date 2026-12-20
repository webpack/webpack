let top;
function setTop() {
	top = "123";
	console.log(top);
}
setTop();
console.log((top += 1), (top += 2));
(function () {
	var once;
	function setOnce() {
		once = 1;
		console.log(once);
	}
	setOnce();
	console.log(once);
})();
(function () {
	let twice;
	function setTwice() {
		twice = 1;
		console.log(twice);
	}
	setTwice();
	twice = 2;
	setTwice();
	console.log(twice);
})();
(function () {
	let shown;
	function setShown() {
		shown = 1;
	}
	setShown();
	console.log(shown, typeof setShown);
})();
(function () {
	let read;
	console.log(read);
	function setRead() {
		read = 1;
	}
	setRead();
	console.log(read);
})();
(function () {
	let outer;
	function setHidden() {
		outer = 1;
		var outer;
		console.log(outer);
	}
	setHidden();
	console.log(outer);
})();
(function () {
	let computed;
	function setComputed() {
		computed = later();
		console.log(computed);
	}
	function later() {
		console.log(computed);
		return 2;
	}
	setComputed();
})();
(function () {
	let observed;
	function setAfterDefault(value = console.log(observed)) {
		observed = 1;
		console.log(value, observed);
	}
	setAfterDefault();
})();
