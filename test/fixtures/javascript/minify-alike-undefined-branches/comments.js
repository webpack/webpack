/*! retained empty declaration */
function held(flag) {
	return flag ? void 5 : void 0;
}
function complete(flag) {
	return flag ? void 1 : void 0;
}
console.log(held(0), held(1), complete(0), complete(1));
