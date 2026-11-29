var runs = 0;
function count() {
	runs++;
}
function run(flag) {
	if (flag) {
		var left = 5;
		while (void count() && --left > 0) var later;
	}
	return [left, later];
}
console.log(run(false), runs);
