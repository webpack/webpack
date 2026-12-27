for (const value of [2, 1n])
	console.log(
		"truth",
		globalThis.runDerived(value, function () {
			console.log("producer");
			return 0;
		})
	);
