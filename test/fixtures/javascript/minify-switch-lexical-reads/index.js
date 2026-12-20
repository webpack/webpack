function c(x) {
	switch (x) {
		case 1:
			let z = 6;
		case 2:
			try {
				z;
			} catch (e) {
				console.log("tdz");
			}
	}
}
c(2);
c(1);

function conditional(x) {
	switch (x) {
		case 1:
			const z = 6;
		case 2:
			try {
				if (z) console.log("initialized");
			} catch (e) {
				console.log("tdz");
			}
	}
}
conditional(2);
conditional(1);
