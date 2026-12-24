// What a `default` runs past the case is a statement, which joins nothing.
switch (a) {
	case b:
		run(1);
	default:
		try {
			run(2);
		} catch (err) {
			run(3);
		}
}
run(4);
