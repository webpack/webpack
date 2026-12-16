export function choose(first, second, source) {
	if (first) return "skip";
	if (!second) return null;
	var value;
	return (value = source.read()) && value.value;
}
const source = {
	read() {
		console.log("read");
		return { value: 42 };
	}
};
console.log(choose(true, true, source), choose(false, false, source), choose(false, true, source));
export function keepsInitializer(test) {
	if (test) return 0;
	var value = source.read();
	return value.value;
}
console.log(keepsInitializer(true), keepsInitializer(false));
