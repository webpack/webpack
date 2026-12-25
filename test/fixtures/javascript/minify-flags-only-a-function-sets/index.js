// A flag no code sets stays what it was made, but where a function reads or
// sets it where it stands.
(function () {
	function readReceiver() {
		say("called");
	}
	const receiver = { readReceiver, value: 2 };
	receiver.readReceiver();
})();
function readsFlag() {
	var second = !1;
	!function () {
		if (!second) say("unset");
	}();
}
function readsNothing() {
	var second = !1;
	!function () {
		if (say(1)) ;
	}();
}
function setsNothing() {
	var observed = false;
	function set() {
		;
		;
	}
	set();
}
function testsFlag() {
	var observed = false;
	function set() {
		if (observed) ;
		;
	}
	set();
}
function readsThis(value) {
	return (function () {
		given(value);
	})();
}
(function () {
	let outer;
	function setHidden() {
		outer = 1;
		let inner = 1;
	}
	setHidden();
})();
const joined = function (value) {
	((first = 1) => {
		const unread = ((inner) => {})();
	})(1);
};
function readsArguments(...values) {
	function arguments() {}
}
(function () {
	function arguments() {}
	say(arguments, typeof arguments);
})(1);
say(typeof (function () {
	return given;
})()(3));
const own = (function recursive(...values) {
	return given(values.length, typeof recursive);
})(2);
function checks(node) {
	function marked(value) {
		{
			return !!(/*! kept */ given(value));
		}
	}
	if (!marked(node)) ;
}
const trace = (label, callback) => callback();
let traced;
traced = trace(1, () => {});
(() => {
	const get = () => given(1);
	const first = say(2),
		second = `item-${get()}-b`;
})();
function addsLast() {
	var first = say(1),
		second = given(2);
	return (first += --second);
}
readsFlag();
readsNothing();
setsNothing();
testsFlag();
readsThis(1);
joined(1);
readsArguments(1);
checks(1);
say(addsLast());
function callsThis(value) { return function () { (this)(say); }(); }
