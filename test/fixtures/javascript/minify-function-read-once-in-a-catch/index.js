function settle(run) {
	try {
		return run();
	} catch (error) {
		const describe = () => {
			let text;
			return (text = `failed: ${error.message}`);
		};
		return describe();
	} finally {
	}
}
function early() {
	try {
		throw new Error("early");
	} catch (error) {
		try {
			report();
		} catch (inner) {
			console.log(inner.name);
		}
		const report = () => console.log(error.message);
	}
}
console.log(settle(() => 1));
console.log(
	settle(() => {
		throw new Error("boom");
	})
);
early();
