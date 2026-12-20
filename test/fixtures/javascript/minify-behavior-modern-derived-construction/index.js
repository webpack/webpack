const events = [];
class Base {
	constructor(value) { events.push("base:" + value); this.value = value; }
}
class ObjectResult extends Base { constructor() { return { value: 7 }; } }
class PrimitiveResult extends Base { constructor() { return 1; } }
class MissingSuper extends Base { constructor() { return undefined; } }
class Twice extends Base {
	constructor() {
		super(2);
		try { super(3); } catch (error) { events.push(error.name); }
	}
}
console.log(new ObjectResult().value, new Twice().value);
for (const Construct of [PrimitiveResult, MissingSuper]) {
	try { new Construct(); } catch (error) { console.log(error.name); }
}
function Target() { this.alternate = new.target === Alternate; }
function Alternate() {}
const result = Reflect.construct(Target, [], Alternate);
console.log(result.alternate, result instanceof Alternate, result instanceof Target, events.join("|"));
