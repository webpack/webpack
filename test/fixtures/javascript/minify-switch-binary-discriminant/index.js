var loud = {
	valueOf() {
		console.log("converted");
		return 1;
	}
};
function expected() {
	console.log("case test");
	return 2;
}
function sum(value) {
	switch (value + 1) {
		case expected():
			console.log("sum matched");
	}
}
function folded(value) {
	var label = "Bar" + value / 4;
	switch (label) {
		case "Bar1":
			console.log("folded matched", value);
	}
}
function either(a, b) {
	var picked = a || b;
	switch (picked) {
		case 0:
			console.log("either zero");
	}
}
sum(loud);
sum(5);
folded(4);
folded(8);
either(0, 0);
either(0, 3);
function masked(value) {
	switch (value & 4) {
		case 0:
			console.log("masked zero", value);
	}
}
masked(1);
masked(4);
