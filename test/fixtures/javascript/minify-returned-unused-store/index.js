export function read() {
	var cached;
	const record = {
		get value() {
			console.log("get");
			return null;
		}
	};
	return ((cached = record.value) === null || cached === void 0) && 1;
}
console.log(read());
