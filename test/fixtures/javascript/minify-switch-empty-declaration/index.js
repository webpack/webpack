for (var selected = 0; selected < 3; selected++) {
	try {
		switch (selected) {
			case 0:
				console.log("zero");
				let unused = Math.max(Infinity, 0);
			default:
				console.log("fallback");
				break;
			case 1:
				let kept = selected;
				console.log("one", kept);
		}
	} catch (error) {
		console.log(error.name);
	}
}

try {
	switch (0) {
		case 0:
			console.log("notice");
			/* @license retained declaration notice */
			let unusedNotice = Math.max(Infinity, 0);
		default:
			console.log("after notice");
	}
} catch (error) {
	console.log(error.name);
}
