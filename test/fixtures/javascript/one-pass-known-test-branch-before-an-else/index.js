var log = [];
function check(value) {
	return value;
}
function run(x, y) {
	if (x)
		if (2)
			if (check(y)) 0;
			else log.push("inner");
		else log.push("dead");
	else log.push("outer");
}
run(false, true);
run(true, false);
console.log(log.join());
