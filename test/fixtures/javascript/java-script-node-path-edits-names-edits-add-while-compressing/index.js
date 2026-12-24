if (0) {
	DEAD;
	mark(1);
}
function run(first) {
	var counted = 1;
	var unread = 2;
	var kept = 3;
	READS;
	WRITES;
	DECLARES;
	LOOPS;
	return kept + first;
}
mark(run(5));
mark(run(6));
