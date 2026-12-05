export function check(type) {
	if (typeof type === "function") {
	} else if (typeof type !== "object" || type.kind !== 1) {
		return;
	}
	console.log(type);
}
export function loose(value) {
	if (value == undefined) {
	} else console.log(value);
	return !(typeof value === "string");
}
function helper() {}
const alias = helper;
console.log(typeof alias);
check(1);
check({ kind: 1 });
console.log(loose(null), loose("x"));
