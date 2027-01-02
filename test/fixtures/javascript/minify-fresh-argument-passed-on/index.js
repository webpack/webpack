// An object passed to a parameter its function only passes on is made once,
// however often the function called there reads it.
var log = [];
function note(first, second) {
	log.push(JSON.stringify(first), first === second);
}
(function (outer) {
	(function (inner) {
		note(inner, inner);
	})(outer);
})({ twice: 1 });
function chained(outer) {
	(function (middle) {
		(function (inner) {
			note(inner, inner);
		})(middle);
	})(outer);
	return 1;
}
chained([2]);
(function (outer) {
	(function (inner) {
		for (var i = 0; i < 2; i++) {
			log.push(inner);
		}
	})(outer);
})({ loop: 3 });
log.push(log[log.length - 1] === log[log.length - 2]);
(function (outer) {
	return (function (inner) {
		return (inner.count = 4) && inner.count + inner.other;
	})(outer);
})({ other: 5 });
(function (outer) {
	(function (inner) {
		log.push(inner);
	})(outer);
})({ once: 6 });
console.log(
	log
		.map(function (item) {
			return typeof item === "object" ? JSON.stringify(item) : item;
		})
		.join()
);
