var log = [];
function dead(x) {
	(function (a) {
		if (a == null) a = 1;
		log.push(a);
	})(x);
}
function readAfter(x) {
	(function (a) {
		if (a == null) a = 1;
		log.push(a);
	})(x);
	log.push(x);
}
function inLoop(x) {
	for (var i = 0; i < 2; i++) {
		(function (a) {
			if (a == null) a = 1;
			log.push(a);
		})(x);
	}
}
function closure(x) {
	(function (a) {
		if (a == null) a = 1;
		log.push(a);
	})(x);
	return function () {
		return x;
	};
}
function mapped(x) {
	(function (a) {
		if (a == null) a = 1;
		log.push(a);
	})(x);
	log.push(arguments[0]);
}
function outer(x) {
	return function (e) {
		e.done ||
			(function (a, b) {
				b = b || 1;
				log.push(a.id, b);
			})(e, x);
	};
}
function local(e) {
	var x = e.x;
	e.done ||
		(function (a, b) {
			b = b || 1;
			log.push(a.id, b);
		})(e, x);
}
dead();
dead(5);
readAfter();
inLoop();
log.push(closure()());
mapped();
var handler = outer();
handler({ id: "a" });
handler({ id: "b" });
local({ id: "c" });
local({ id: "d", x: 2 });
local({ id: "e", done: true });
console.log(log.join());
