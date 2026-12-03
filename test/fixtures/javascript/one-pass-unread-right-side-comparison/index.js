function logical(a) {
	a && a.in == 1;
	a || a.out === 2;
	a ?? a.value != 3;
	a && !a.flag;
	return typeof void (a && a.in == 1, 0);
}
function branches(a, b) {
	a ? b.c == 1 : console.log("no");
	a ? console.log("yes") : typeof b.d;
}
function kept(a, b, c) {
	a && b === c;
	!a.in && console.log("left");
}
console.log(logical({ in: 1 }), logical(null));
branches(true, { c: 1 });
branches(false, { d: 2 });
kept({ in: 0 }, 1, 2);
