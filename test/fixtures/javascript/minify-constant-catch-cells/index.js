export function cells() {
	var callbacks = [];
	for (var index = 0; index < 2; index++) {
		try { throw 1; } catch (value) {
			callbacks.push(() => ++value);
		}
	}
	return callbacks;
}
export function write() {
	var result;
	try { throw 2; } catch (value) {
		value++;
		result = value;
	}
	return result;
}
