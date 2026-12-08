var log = [];
function quoted(a) {
	if (!a) log.push(`line\n${a}`);
	if (!a) log.push(`brace${"}"}`, "q\"uote");
	if (!a) log.push(`half${a / 2}`);
	if (!a) log.push(`outer${`inner${a}`}`, `${/}`/.test(a)}`);
}
function tag() {
	return 1;
}
function divided(a, b) {
	if (tag`${a++ / b}` || tag`/}`) log.push("divided");
}
quoted(0);
quoted(1);
divided(4, 2);
console.log(JSON.stringify(log));
