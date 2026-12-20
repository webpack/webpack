var log = [];
function a(value) {
	log.push("a" + value);
	return value;
}
function elseIf(t, u) {
	if (a(t));
	else if (a(u)) log.push("y");
}
elseIf(0, 1);
elseIf(1, 1);
console.log(log.join());
