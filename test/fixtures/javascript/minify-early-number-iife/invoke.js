for (resultMode = 0; resultMode < 3; resultMode++) {
	for (const fn of [f1, f2, earlyRead, earlyClosure]) {
		trace.length = 0;
		try {
			console.log(fn({ get prop() {
				trace.push("property");
				return { valueOf() { trace.push("convert property"); return 20; } };
			} }));
		} catch (error) { console.log(error.name, error.message); }
		console.log(trace.join(","));
	}
}
