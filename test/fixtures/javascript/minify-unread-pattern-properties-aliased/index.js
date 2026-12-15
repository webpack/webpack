function aliased() {
	const { prototype: shared } = Object;
	Object.defineProperty(shared, "added", {
		configurable: true,
		get() {
			console.log("getter");
		}
	});
	const { added } = {};
	delete shared.added;
}
aliased();
