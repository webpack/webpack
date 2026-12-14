function retained(aaaaaaaa) {
	return { aaaaaaaa, value: aaaaaaaa, ["__proto__"]: aaaaaaaa };
}
function pinned(zzzzzzzz) {
	return eval("zzzzzzzz");
}
function holder(name) {
	return function keepThis() {
		return name;
	};
}
class ClassToKeep {
	constructor(aaaa) {
		this.value = aaaa;
	}
}
console.log(
	JSON.stringify(retained(3)),
	pinned(4),
	holder(5)(),
	new ClassToKeep(6).value
);
