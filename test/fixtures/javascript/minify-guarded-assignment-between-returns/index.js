function select(accept, source) {
	var value = 1;
	if (!accept()) return value;
	if (source.enabled) value = source.read();
	console.log("after");
	return { value };
}
for (const accepted of [false, true]) {
	for (const enabled of [false, true]) {
		console.log(select(() => accepted, {
			get enabled() { console.log("test"); return enabled; },
			read() { console.log("read"); return 2; }
		}));
	}
}
