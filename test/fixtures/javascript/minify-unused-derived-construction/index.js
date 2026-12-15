class Base {
	constructor() {}
}
class Derived extends Base {}
const make = value => () => value;
make(new Derived());

class Implicit {}
class Empty extends Implicit {}
new Empty();

class Effect {
	constructor() {
		console.log("constructed");
	}
}
class WithEffect extends Effect {}
new WithEffect();

class Changed extends Base {}
Object.setPrototypeOf(Changed, Effect);
new Changed();

try {
	class Invalid extends (() => {}) {}
	new Invalid();
} catch (error) {
	console.log(error.name);
}

class Commented {
	/*! a kept comment keeps the class */
}
new Commented();

class Middle extends Base {}
class Leaf extends Middle {}
new Leaf();
