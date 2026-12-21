function render(items) {
	check: {
		const count = items.length;
		if (typeof items === "string" && false) break check;
		console.log(count, count + 1);
	}
	console.log("rendered");
}
render([1, 2]);
render([]);
