var log = [];
function use(value) {
	log.push(value);
	return value;
}
function run(a, c, d, e, k) {
	// Read only after its declarator: each read may print `a`.
	var kept = a;
	use(kept);
	use(kept + 1);
	// Taken by `delete`: kept as its own name.
	var deleted = c;
	log.push(delete deleted);
	// Read before its declarator: kept as its own name.
	use(early);
	use(early);
	var early = d;
	// Declared in a block, read after the block ends.
	if (a) {
		var leaks = e;
		use(leaks);
	}
	use(leaks);
	// Declared in a block and read in it alone.
	if (c) {
		var inner = k;
		use(inner);
	}
	// A block binding the same name hides it from the alias.
	{
		let kept = "shadow";
		use(kept);
	}
	return [kept, deleted, early, leaks];
}
log.push(run(1, 2, 3, 4, 5).join("|"));
log.push(run(0, 0, 3, 4, 5).join("|"));
console.log(log.join(","));
