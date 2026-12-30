function run() {
	for (var hook; ; ) {
		console.log(hook?.(console.log("skipped")));
		break;
	}
}
run();
