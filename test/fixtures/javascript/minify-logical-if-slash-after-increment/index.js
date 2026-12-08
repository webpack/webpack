var log = [];
function tag() {
	return 1;
}
function divided(a, b) {
	if (tag`${a++ / b}` || tag`/}`) log.push("divided");
}
divided(4, 2);
console.log(log.join());
