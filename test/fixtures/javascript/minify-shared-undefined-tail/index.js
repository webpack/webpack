function shared() {
	return console.log("test") ? void 5 : void 5;
}

function effects(flag) {
	return flag ? void console.log("left") : void console.log("right");
}

function nested(flag) {
	if (flag) return console.log("nested") ? void 5 : void 5;
	console.log("after");
}

function protectedReturn(flag) {
	try {
		return flag ? void console.log("try") : void 5;
	} finally {
		console.log("finally");
	}
	console.log("unreachable");
}

function mixed(flag) {
	return flag ? void 5 : 5;
}

async function* awaited(flag) {
	return flag ? void console.log("awaited") : void 5;
}

console.log(shared(), effects(true), effects(false));
console.log(nested(true), nested(false));
console.log(protectedReturn(true), protectedReturn(false));
console.log(mixed(true), mixed(false));
