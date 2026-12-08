var log = [];
function g() {
	log.push("g");
}
function thrown() {
	g();
	x = 10;
	throw new Error("thrown");
	if (x) {
		var x;
	}
}
function kept() {
	g();
	x = 10;
	throw new Error("kept");
	if (x) {
		var x, g;
	}
}
try {
	thrown();
} catch (error) {
	log.push(error.message);
}
try {
	kept();
} catch (error) {
	log.push(error instanceof TypeError);
}
console.log(log.join(), typeof x);
