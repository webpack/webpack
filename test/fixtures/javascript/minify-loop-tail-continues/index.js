function actions(values) {
	const out = [];
	for (const value of values) {
		if (value === 1) {
			const mark = "one";
			out.push(mark);
			continue;
		}
		if (value === 2) {
			const mark = "two";
			out.push(mark);
			continue;
		}
		out.push("other");
	}
	return out.join(",");
}
console.log(actions([1, 2, 3, 1]));

outer: for (const first of [1, 2]) {
	for (const second of [1, 2, 3]) {
		if (first === second) {
			console.log("outer", first, second);
			continue outer;
		}
		if (second === 1) {
			console.log("inner", first, second);
			continue;
		}
		console.log("tail", first, second);
	}
}
