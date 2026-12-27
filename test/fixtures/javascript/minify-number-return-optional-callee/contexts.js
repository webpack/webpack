var seen = [];
function read(undefined) {
	var absent = null;
	var object = { key: absent?.() === null };
	if (null == absent?.()) seen.push("if");
	return [
		object.key,
		null !== absent?.(),
		null === undefined,
		absent?.() === null ? "yes" : "no"
	];
}
console.log(read(5).join(","), read(void 0).join(","), seen.join("|"));
class Holder {
	static value = null === void 0;
	constructor() {
		this.value = null == void 0;
	}
}
console.log(Holder.value, new Holder().value);
