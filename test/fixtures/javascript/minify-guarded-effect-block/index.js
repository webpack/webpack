function visit(a, b) {
	if (a) {
		console.log("before");
		if (b) switch (console.log("inside")) { case 1: case 2: break; }
		console.log("after");
	}
}
visit(false, true);
visit(true, false);
visit(true, true);
