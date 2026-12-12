globalThis.findPackage = (visit, find) => {
	let result;
	visit((name) => {
		if (name === "node_modules") return true;
		result = find(name);
		if (result) return true;
	});
	return result;
};

console.log(
	globalThis.findPackage(
		(check) => check("project"),
		(name) => name + "/package.json"
	)
);
