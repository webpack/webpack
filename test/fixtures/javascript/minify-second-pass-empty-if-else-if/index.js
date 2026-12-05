export function check(type) {
	if (typeof type === "function") {
	} else if (typeof type !== "object" || type.kind !== 1) {
		return;
	}
	console.log(type);
}
