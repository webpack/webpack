function complete(flag) {
	return flag ? void 5 : void 0;
}
console.log(complete(1), complete(0));
function kept(value) {
	return value + 2;
}
var saved = kept;
console.log(saved(5));
