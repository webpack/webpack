var log = [];
function swapped(flag) {
	if (!flag) {
		for (var i = 0; i < 2; i++) log.push("a" + i);
		for (var j = 0; j < 2; j++) log.push("b" + j);
	} else for (var k = 0; k < 2; k++) log.push("c" + k);
}
function kept(flag, inner) {
	if (!flag) {
		for (var i = 0; i < 2; i++) log.push("d" + i);
		for (var j = 0; j < 2; j++) log.push("e" + j);
	} else for (var k = 0; k < 2; k++) if (inner) log.push("f" + k);
}
swapped(false);
swapped(true);
kept(false, false);
kept(true, true);
kept(true, false);
console.log(log.join());
