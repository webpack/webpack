let iterations = 0;
let first;
loop: while (iterations < 3) {
	try {
		if (iterations === 2) break loop;
	} finally {
		first = ++iterations === 1;
	}
	unused: {
		if (first) continue loop;
		console.log(iterations);
	}
	switch (console.log("switch")) {
		case 1: continue loop;
	}
}

used: {
	if (iterations) break used;
	try {
		console.log("unreachable");
	} finally {
		console.log("finally");
	}
}
console.log(iterations);
