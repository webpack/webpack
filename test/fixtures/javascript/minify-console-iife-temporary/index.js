function report(error) {
	const detail = (function () {
		try {
			return String(error);
		} catch (other) {
			return other.name;
		}
	})();
	console.log("failure", detail);
}
report({ toString() { throw new Error("conversion"); } });
report("text");
