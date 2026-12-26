function has(name, value) {
	const supported = "function" == typeof Object;
	if (name == "use asm") return supported ? Object(value).toString() : this;
	name.length;
	return value != null ? value : (name.trim(), Boolean(name) || false);
}
console.log(has("use asm", 1), has("b"), has("c", 2));
