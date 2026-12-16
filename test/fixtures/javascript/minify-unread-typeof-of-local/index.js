function collapsed(callback) {
	var value;
	value = typeof callback === "function" ? callback() : callback;
	return "stirng" == typeof value && console.log("unexpected");
}
function deadZone() {
	try {
		typeof later;
		let later = 1;
		return later;
	} catch (error) {
		return error.name;
	}
}
function missing() {
	typeof undeclaredGlobalName;
	return typeof undeclaredGlobalName, "no throw";
}
console.log(
	collapsed(() => {
		console.log("called");
		return "string";
	}),
	collapsed(5),
	deadZone(),
	missing()
);
