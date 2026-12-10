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
var α = 4;
function unicode(t) {
	if (t) return;
	note(α / 2);
	note("unicode");
}
bracket(false);
bracket(true);
control(false);
control(true);
guard(0);
guard(1);
unicode(0);
unicode(1);
console.log(log.join());
