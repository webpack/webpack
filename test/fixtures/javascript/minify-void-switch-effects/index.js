const result = (function () {
	switch ((console.log("test"), 1)) {
		case 1:
			console.log("first");
			console.log("second");
	}
})();
const receiver = (function () {
	switch (1) {
		case 1:
			console.log(this === undefined);
	}
})();
console.log(result, receiver);
