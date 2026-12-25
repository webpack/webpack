// Each `via...` is read off the global object, so it keeps its name.
var viaMember = "member";
var viaVariable = "variable";
var viaReturned = "returned";
var viaCopied = "copied";
var viaApplied = "applied";
var viaBound = "bound";
var viaEval = "eval";
var viaFunction = "function";
var renamedName = "renamed";
console.log({ held: this }.held.viaMember);
var holder = { held: this };
console.log(holder.held.viaVariable, Object.freeze(holder) === holder);
function returns() {
	var made = { held: this };
	return made;
}
console.log(returns().held.viaReturned);
var copied = returns();
console.log(copied.held.viaCopied);
function applied(first) {
	console.log(first.viaApplied);
}
applied.apply(null, [this]);
function bound(first, second) {
	console.log(first, second.viaBound);
}
bound.bind(null, 1)(this);
var evaluate = eval;
var evaluateAgain = evaluate;
console.log(evaluateAgain("viaEval"));
var construct = Function;
var constructAgain = construct;
console.log(constructAgain("return viaFunction")());
console.log(renamedName);
