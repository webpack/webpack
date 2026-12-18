var log = [];
function exitThenIf(t, u) {
	if (t) return;
	if (u) log.push("x");
}
function exitThenAssign(t, u) {
	if (t) return;
	if (u) log.length = 0;
}
exitThenIf(0, 1);
exitThenIf(1, 1);
exitThenAssign(0, 0);
console.log(log.join());
