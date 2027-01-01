const log = [];
const note = (value) => (log.push(value), value);
function setInside() {
	var a = 0;
	function set() {
		a = 2;
		return 4;
	}
	var b = set();
	return a + b;
}
function setAndPassed(target) {
	var value;
	var result = (() => {
		value = 1;
	})();
	target[note(value)] = result;
	return Object.keys(target).join();
}
function memberTwice() {
	var object = { p: 1, q: "q" };
	var list = [object];
	note(list[0].p);
	return [object.p, object.q].join();
}
function memberSet() {
	var object = { p: 1 };
	var list = [object];
	list[0].p = 3;
	return object.p;
}
function memberCalled() {
	var object = { p: 1 };
	var list = [object];
	try {
		list[0].p();
	} catch (error) {
		note(error.name);
	}
	return object.p;
}
function memberMissing() {
	var object = { p: 1 };
	var list = [object];
	note(typeof list[0].toString);
	return object.p;
}
function constantSet() {
	const a = 0;
	const b = (() => {
		a = 2;
		return 4;
	})();
	return a + b;
}
function inLoop() {
	for (var i = 0; i < 3; i++) {
		var last;
		(() => {
			last = i ? last + 1 : 5;
		})();
		note(last);
	}
	return last;
}
function passedOn(a) {
	var doubled;
	if (a) {
		doubled = a * 2;
		console.log(doubled);
		note(doubled);
	}
	return doubled;
}
const target = {};
console.log(setInside(), setAndPassed(target), memberTwice(), memberSet());
console.log(memberCalled(), memberMissing(), inLoop(), passedOn(2));
try {
	constantSet();
} catch (error) {
	note(error.name);
}
console.log(log.join());
