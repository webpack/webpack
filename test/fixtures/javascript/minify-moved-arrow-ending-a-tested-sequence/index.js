var log = [];
function note(value) {
	log.push(value);
}
function picked() {
	var made = () => 1;
	(note("picked"), made) ? note("yes") : note("no");
}
function joined() {
	var made = () => 1;
	(note("joined"), made) && note("and");
}
function tested(value) {
	var made = () => value;
	if ((void 0 && value, made)) note("test");
	else note("else");
}
picked();
joined();
tested(1);
console.log(log.join());
