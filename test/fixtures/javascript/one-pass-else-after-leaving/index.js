var log = [];
function chain(a, b) {
	if (a) return 1;
	else if (b) return 2;
	return 3;
}
function nested(a, b, c) {
	if (a) {
		return 1;
	} else {
		if (b) return 2;
		else if (c) return 4;
		return 3;
	}
}
function thrown(a) {
	if (a) throw new Error("a");
	else log.push("not a");
	return log.length;
}
function looped(list) {
	for (var i = 0; ; i++) {
		if (i >= list.length) break;
		else log.push(list[i]);
	}
	return i;
}
function scoped(a) {
	if (a) return 1;
	else {
		let a = 2;
		log.push(a);
	}
	return a;
}
function declared(a) {
	if (a) return 1;
	else {
		var later = a + 1;
	}
	return later;
}
function emptied(a) {
	if (a) {
		log.push("a");
		return;
	} else;
	log.push("not a");
}
var caught;
try {
	thrown(true);
} catch (error) {
	caught = error.message;
}
console.log(
	chain(1, 0),
	chain(0, 1),
	chain(0, 0),
	nested(0, 0, 1),
	nested(0, 1, 0),
	nested(0, 0, 0),
	nested(1),
	thrown(false),
	caught,
	looped([5, 6]),
	scoped(0),
	declared(0),
	emptied(1),
	emptied(0),
	log
);
