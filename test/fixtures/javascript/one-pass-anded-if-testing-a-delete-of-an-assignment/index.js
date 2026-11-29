var b = 1;
var seen = [];
function run(x, y) {
	if (x) if (delete (b = 0)) seen.push("a");
	if (x) if (y) if (delete ((b = 2), y)) seen.push("b");
	if (delete (b += 3)) if (x) seen.push("c");
	return b;
}
console.log(run(true, true), run(false, true), seen);
