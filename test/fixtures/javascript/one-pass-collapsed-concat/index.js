function concatReceiverLength() {
	const a = [1, 2];
	return a.concat([3]).length;
}
function concatReceiverJoin() {
	const a = [1, 2];
	return a.concat([3]).join(",");
}
function concatArgLength() {
	const b = [3];
	return [1, 2].concat(b).length;
}
function concatArgJoin() {
	const b = [3];
	return [1, 2].concat(b).join(",");
}
function concatBothJoin() {
	const a = [1, 2];
	const b = [3];
	return a.concat(b).join("-");
}
function concatScalarArg() {
	const x = 4;
	return [1, 2].concat(x);
}
function concatHoleReceiverLength() {
	const a = [1, , 3];
	return a.concat([4]).length;
}
console.log(
	concatReceiverLength(),
	concatReceiverJoin(),
	concatArgLength(),
	concatArgJoin(),
	concatBothJoin(),
	concatScalarArg(),
	concatHoleReceiverLength()
);
