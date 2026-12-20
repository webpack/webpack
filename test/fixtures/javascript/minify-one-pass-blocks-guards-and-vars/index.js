var log = [];
function check(value) {
	log.push("check");
	return value;
}
function side(name) {
	log.push(name);
	return name;
}
function blockBranch(value) {
	if (check(value)) {
		side("a");
		side("b");
	} else {
		side("c");
		side("d");
	}
}
function blockBranchSharedTail(value) {
	if (check(value)) {
		side("a");
		side("b");
	} else side("b");
}
function blockElseSharedTail(value) {
	if (check(value)) side("b");
	else {
		side("a");
		side("b");
	}
}
function labeledBlockBranch(value) {
	if (check(value)) {
		side("a");
		label: {
			(side("b"), side("c"));
		}
	} else side("d");
}
function blockWithCalledFunction(value) {
	if (check(value)) side("a");
	else {
		(function () {
			side("called");
		})();
		side("b");
	}
}
function guardInBlock(value) {
	{
		side("start");
		if (check(value)) return;
		side("rest");
	}
	side("after");
}
function guardInBlockLast(value) {
	{
		side("start");
		if (check(value)) return;
	}
	side("after");
}
function guardInLoopBlock(values) {
	for (var i = 0; i < values.length; i++) {
		{
			side("start");
			if (check(values[i])) continue;
			side("rest");
		}
		side("after");
	}
}
function guardInLabelBlock(value) {
	outer: {
		{
			side("start");
			if (check(value)) break outer;
			side("rest");
		}
		side("after");
	}
	side("end");
}
function guardAfterVar(value) {
	var first = side("first");
	{
		var second = side("second");
		if (check(value)) return;
		side(first + second);
	}
	side("after");
}
function guardEndsInIf(value) {
	{
		side("start");
		if (check(value)) return;
		if (check(!value)) side("inner");
	}
	side("after");
}
function guardEndsBodyInIf(value) {
	{
		side("start");
		if (check(value)) return;
		if (check(!value)) side("inner");
	}
}
function guardInLoopOnlyBlock(values) {
	for (var i = 0; i < values.length; i++) {
		{
			side("start");
			if (check(values[i])) continue;
			side("rest");
		}
	}
}
function guardInLoopAfterStatement(values) {
	for (var i = 0; i < values.length; i++) {
		side("first");
		{
			side("start");
			if (check(values[i])) continue;
			side("rest");
		}
		side("after");
	}
}
function guardAfterIf(value) {
	{
		if (value) side("before");
		side("start");
		if (check(value)) return;
		side("rest");
	}
	side("after");
}
function nestedSharedTail(value, other) {
	if (other) side("other");
	else if (check(value)) {
		side("a");
		side("b");
	} else side("b");
}
function sharedTailAssignment(value) {
	var seen = 0;
	if (check(value)) {
		seen = 1;
		side("b");
	} else side("b");
	return seen;
}
function shortSharedTail(value, other, f) {
	var seen = 0;
	if (other) side("other");
	else if (check(value) || check(other)) {
		seen = 1;
		f();
	} else f();
	return seen;
}
var arrowSequenceEnd = (value, other) => {
	if (other) value = side("a");
	else value = check("b");
	value = value + "!";
	return value;
};
function varAfterLabelBreak(value) {
	label: {
		if (check(value)) break label;
		var x = side("x");
	}
	return side("after");
}
function blockVarCollapses() {
	{
		var x = side("x");
	}
	var y = side("y");
	return [x, y];
}
function nestedBlockVarCollapses(value) {
	{
		side("start");
		if (check(value)) return;
		{
			side("inner");
			var x = side("x");
		}
	}
	side(x);
}
function labelVarCollapses() {
	label: {
		var x = side("x");
	}
	var y = side("y");
	return [x, y];
}
function negatedRegExpCall(text) {
	if (/a,b/.test(text)) return;
	side("regexp");
	for (var i = 0; i < 1; i++) side("loop");
}
function negatedCalledFunction(value) {
	if (
		(function () {
			return value;
		})()
	)
		return;
	side("called");
	for (var i = 0; i < 1; i++) side("loop");
}
blockBranch(true);
blockBranch(false);
blockBranchSharedTail(true);
blockBranchSharedTail(false);
blockElseSharedTail(true);
blockElseSharedTail(false);
labeledBlockBranch(true);
labeledBlockBranch(false);
blockWithCalledFunction(true);
blockWithCalledFunction(false);
guardInBlock(true);
guardInBlock(false);
guardInBlockLast(true);
guardInBlockLast(false);
guardInLoopBlock([true, false]);
guardInLabelBlock(true);
guardInLabelBlock(false);
negatedRegExpCall("a,b");
negatedRegExpCall("c");
negatedCalledFunction(true);
negatedCalledFunction(false);
guardAfterVar(true);
guardAfterVar(false);
guardEndsInIf(true);
guardEndsInIf(false);
guardEndsBodyInIf(true);
guardEndsBodyInIf(false);
guardInLoopOnlyBlock([true, false]);
guardInLoopAfterStatement([true, false]);
guardAfterIf(true);
guardAfterIf(false);
nestedSharedTail(true, false);
nestedSharedTail(false, false);
nestedSharedTail(false, true);
log.push(sharedTailAssignment(true), sharedTailAssignment(false));
log.push(
	shortSharedTail(true, false, function () {
		side("end");
	}),
	shortSharedTail(false, false, function () {
		side("end");
	}),
	shortSharedTail(false, true, function () {
		side("end");
	})
);
log.push(arrowSequenceEnd("x", true), arrowSequenceEnd("x", false));
log.push(varAfterLabelBreak(true), varAfterLabelBreak(false));
nestedBlockVarCollapses(true);
nestedBlockVarCollapses(false);
log.push(blockVarCollapses().join(), labelVarCollapses().join());
console.log(log.join());
