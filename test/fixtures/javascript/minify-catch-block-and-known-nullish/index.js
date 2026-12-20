let size = 5n;
let missing = null;
export function read(fallback) {
	return [size ?? fallback(), missing ?? fallback()];
}
export function guarded(run) {
	try {
		run();
	} catch {
		{
			console.log("failed");
		}
	}
}
console.log(read(() => 1));
guarded(() => {
	throw 1;
});
