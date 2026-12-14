try {
	class C extends (0, () => {}) {}
	console.log(C);
} catch (error) {
	console.log(error.name);
}
console.log(new (class extends (console.log("base"), class {}) {})());
