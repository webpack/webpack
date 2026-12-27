function complete(flag) {
	return flag ? void 5 : void 0;
}
console.log(complete(1), complete(0));
class Other {
	method() {
		return 7;
	}
}
console.log(new Other().method(), new Other().method());
