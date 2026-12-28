var captured;
function use(value) {
	if (typeof value === "function") {
		captured = value;
		console.log("captured", value());
	} else {
		console.log("value", value);
	}
}
function g() { return 7; }
function h() { throw new Error("unreachable initializer"); }
function tail() { throw new Error("unreachable tail"); }
