function ownArguments(value) {
	return arguments[0];
}
var argumentsAlias = ownArguments;
console.log("arguments", ownArguments(1), argumentsAlias(2));
function ownThis() {
	return this === void 0;
}
var thisAlias = ownThis;
console.log("this", ownThis(), thisAlias());
function ownTarget() {
	return new.target === void 0;
}
var targetAlias = ownTarget;
console.log("target", ownTarget(), targetAlias());
function observed() {
	return opaqueFrame();
}
var observedAlias = observed;
console.log("frame", observed(), observedAlias());
function pinned(value) {
	return eval("value");
}
var pinnedAlias = pinned;
console.log("eval-frame", pinned(1), pinnedAlias(2));
