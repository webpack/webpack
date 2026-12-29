// Added to a program of `ironclad-dynamic/`: writes what each of its exports does.
const show = (value, depth = 0) => {
	if (typeof value === "string") return `"${value}"`;
	if (value === null || typeof value !== "object") {
		return value === 0 && 1 / value < 0 ? "-0" : `${value}`;
	}
	if (depth > 5) return "…";
	let text = "";
	for (const name in value) {
		text += `${name}: ${show(value[name], depth + 1)}, `;
	}
	return `{ ${text}}`;
};

for (const name in exports) {
	let outcome;
	try {
		outcome = `returned ${show(exports[name]())}`;
	} catch (error) {
		outcome =
			error instanceof TypeError ||
			error instanceof RangeError ||
			error instanceof ReferenceError
				? `threw ${error.name}: ${error.message}`
				: `threw ${show(error)}`;
	}
	console.log(`${name} ${outcome}`);
}

// Outside ASCII, and outside the Basic Multilingual Plane.
console.log("é ✓ 😀");
throw new RangeError("the end");
