function tryExit(condition, run, fail, observe) {
	if (condition) try { return run(); }
	catch { observe("catch"); }
	finally { observe("finally"); }
	else throw fail();
}
