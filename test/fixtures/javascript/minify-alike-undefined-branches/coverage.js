function complete(flag) {
	return flag ? void 5 : void 0;
}
function partial(flag) {
	return flag ? void 3 : void 0;
}
var saved = partial(2);
console.log(complete(1), complete(0), partial(1), saved);
function named(flag) {
	return flag ? void 1 : void 0;
}
console.log(named.name, named.length, named(0));
var alias = named;
console.log(alias === named, alias(1));
