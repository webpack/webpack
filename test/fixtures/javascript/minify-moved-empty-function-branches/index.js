// A function running nothing, moved to its one call in a branch.
(function () {
	var first = function () {};
	if (a) run(1);
	else if (b) first();
	run(2);
	var second = function () {};
	if (a) {
		if (b) second();
	} else run(3);
})();
