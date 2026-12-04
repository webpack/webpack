class Base {
	constructor(...values) {
		this.values = values;
	}
}
class Rest extends Base {
	constructor(...parts) {
		super(...parts);
	}
}
class Arguments extends Base {
	field = "set";
	constructor() {
		super(...arguments);
	}
}
class Named extends Base {
	constructor(first) {
		super(...arguments);
	}
}
class More extends Base {
	constructor() {
		super(...arguments);
		this.more = true;
	}
}
console.log(
	new Rest(1, 2).values,
	new Arguments(3).values,
	new Arguments().field,
	Rest.length,
	Arguments.length,
	Named.length,
	new More(4).more
);
