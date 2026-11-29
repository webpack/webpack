var a = 1;
function run(flag) {
	if (flag)
		if (((a = 0) || "set") && 0) var kept;
	return [a, kept];
}
console.log(run(true), run(false));
