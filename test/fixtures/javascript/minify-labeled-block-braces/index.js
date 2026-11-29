function leaked() {
	L: {
		{
			let o = 1;
			do {} while (o-- > 0);
		}
	}
	try {
		return o;
	} catch (error) {
		return error.name;
	}
}

var t = 5;
function shadowed() {
	if (t-- <= 0) return "early";
	L: {
		{
			let t = 3;
			while (t-- > 0) {}
		}
	}
	return t;
}

function g() {
	console.log("g");
	return 1;
}
function thenCall() {
	L6: {
		if ("q") {
			const c7 = g();
			console.log(c7);
		}
	}
	g();
}
function thenTemplate() {
	L6: {
		if ("q") {
			const c7 = g();
			console.log(c7);
		}
	}
	`${g()}`;
}

console.log(leaked());
try {
	console.log(shadowed());
} catch (error) {
	console.log(error.name);
}
thenCall();
try {
	thenTemplate();
} catch (error) {
	console.log(error.name);
}
