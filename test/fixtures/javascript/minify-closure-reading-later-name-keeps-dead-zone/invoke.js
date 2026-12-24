for (const run of [reads, calls, aliases]) {
	try {
		console.log(run([1])());
	} catch (error) {
		console.log(error.name);
	}
	console.log(typeof run([]));
}
