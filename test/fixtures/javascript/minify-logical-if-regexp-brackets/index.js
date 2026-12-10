var log = [];
function note(value) {
	log.push(String(value));
}
function bracket(b) {
	if ((note(/\),!x\)/), !b)) note("bracket");
}
function control(b) {
	if ((note(/x/), !b)) note("control");
}
function guard(t) {
	if (t) return;
	note(/\(/);
	note("guard");
}
bracket(false);
bracket(true);
control(false);
control(true);
guard(0);
guard(1);
console.log(log.join());
