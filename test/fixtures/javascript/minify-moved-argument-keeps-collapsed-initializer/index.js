function clean(s) {
	return (s || "").trim();
}
function cleanNested(s) {
	return (s || "").trim();
}
function read(text) {
	const raw = text();
	return clean(raw.replace(/x/g, "y"));
}
function readNested(text) {
	const box = text();
	const raw = box.value;
	return cleanNested(raw.replace(/x/g, "y"));
}
globalThis.read = read;
globalThis.readNested = readNested;
console.log(
	globalThis.read(function () {
		return " axb ";
	}),
	globalThis.readNested(function () {
		return { value: " xx " };
	})
);
