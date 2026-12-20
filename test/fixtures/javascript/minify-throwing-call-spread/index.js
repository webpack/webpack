try {
	Math.max(...null);
} catch (error) {
	console.log(error.name);
}
try {
	({
		get method() {
			console.log("getter");
			return Math.max;
		}
	}).method(...null);
} catch (error) {
	console.log(error.name);
}
