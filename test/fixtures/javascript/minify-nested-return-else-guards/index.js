function dangling(a, b, c) {
	if (a) if (b) if (c) return "c"; else return "d"; else return "b";
	else return "outer";
}
console.log(dangling(1, 1, 1), dangling(1, 1, 0), dangling(1, 0, 0), dangling(0, 0, 0));

function lexical(a, b) {
	if (a) if (b) return "return"; else {
		console.log(typeof value);
		let value = 2;
		return value;
	}
	return "end";
}
try { console.log(lexical(1, 0)); } catch (error) { console.log(error.name); }
console.log(lexical(1, 1), lexical(0, 0));

function blockFunction(a, b) {
	if (a) if (b) return "return"; else { function inner() {} }
	return typeof inner;
}
console.log(blockFunction(1, 0), blockFunction(1, 1), blockFunction(0, 0));

function loop() {
	var log = [], n = 0;
	while (n++ < 2) if (true) if (n > 10) return "bad"; else log.push(n);
	return log.join("|");
}
console.log(loop());

function commented(a, b) {
	if (a) /*! before */ if (b) return "return"; else /*! after */ console.log("else");
}
commented(1, 0);
