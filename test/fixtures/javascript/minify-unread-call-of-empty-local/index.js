// A call of an empty local, read elsewhere where nothing reads it, goes with
// the declaration.
const log = [];
let turns = 0;
function statement(value) {
	const empty = function () {};
	empty;
	empty(value);
	log.push("statement");
}
function named() {
	const empty = function own() {};
	empty;
	empty();
	log.push("named");
}
function labeled(value) {
	const empty = () => {};
	empty;
	outer: empty(value);
	log.push("labeled");
}
function looped(value) {
	const empty = () => {};
	empty;
	while (turns++ < 2) empty(value);
	log.push("looped");
}
function guarded(value) {
	const empty = () => {};
	empty;
	if (turns) empty(value);
	log.push("guarded");
}
statement(1);
statement(2);
named();
named();
labeled(1);
labeled(2);
looped(1);
looped(2);
guarded(1);
guarded(0);
console.log(log.join());
