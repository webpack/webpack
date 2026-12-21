function use(make, input) {
	make();
	return input;
}
function render(input) {
	return use(
		() =>
			class {
				[console.log("key", this && this.key)]() {}
			},
		input
	);
}
export async function prerender(input) {
	return render(input);
}
prerender.call({ key: "x" }, 1).then((value) => console.log("made", value));
