function run() {
	var value = 1;
	var alias = value;
	TAKEN;
	mark(alias);
	value = next();
	mark(value);
	mark(value);
	var other = 3;
	mark(other);
}
run();
run();
