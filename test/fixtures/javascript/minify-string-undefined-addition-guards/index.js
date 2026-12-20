function shadow(undefined) {
	console.log("shadow " + undefined);
}
shadow({
	toString() {
		console.log("convert");
		return "local";
	}
});
with ({ undefined: "inside" }) {
	console.log("with " + undefined);
}
console.log("effect " + void console.log("effect"));
console.log(undefined + " reversed");
