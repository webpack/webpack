var log = [];
function joined(list) {
	var names, i, l;
	names = list.length ? list : [0];
	for (i = 0, l = names.length; i < l; i++) log.push(names[i]);
	return i + l;
}
function literal() {
	var i;
	for (i = 0, 0; i < 2; i++) log.push(i);
	return i;
}
function reordered() {
	var a, b;
	for (b = 1, a = b; a < 3; a++) log.push(a, b);
	return a;
}
function preset() {
	var a,
		b = 2;
	for (a = b, b = 5; a < 3; a++) log.push(a, b);
	return a + b;
}
function called() {
	var a;
	for (a = 1, log.push("start"); a < 2; a++) log.push(a);
	return a;
}
function kept(flag) {
	if (flag) var result = 1;
	return result;
}
console.log(kept(1), kept(0));
console.log(joined([3, 4]), literal(), reordered(), preset(), called(), log.join());
