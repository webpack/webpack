function finish() {
	try {
		return;
	} finally {
		missing();
		return;
	}
}
for (;;) {
	try {
		continue;
	} catch (error) {
		console.log(error);
	} finally {
		finish();
		continue;
	}
}
