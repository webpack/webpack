var prefix = 1;
prefix++;
let C;
C = class {
	field = typeof C;
	constructor(value) {
		this.value = value;
	}
};
console.log(prefix, C.name, new C(3).value, new C(4).field);
