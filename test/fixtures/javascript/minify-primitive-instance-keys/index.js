"use strict";
var counter = {
	get another() {
		console.log("get");
		return {
			valueOf: function () {
				console.log("convert");
				return 1;
			}
		};
	},
	set another(value) {
		console.log("set", value);
	}
};
class UpdateKey {
	[counter.another++] = 123;
}
function condition() {
	console.log("condition");
	return true;
}
class Base {
	constructor() {
		console.log("base");
	}
}
class After extends Base {
	constructor() {
		super();
		class AfterKey {
			[condition() ? this.k = 1 : this.k = 2]() {}
		}
		console.log(this.k);
	}
}
class Before extends Base {
	constructor() {
		class BeforeKey {
			[condition() ? this.k = 1 : this.k = 2]() {}
		}
		super();
	}
}
new After();
try {
	new Before();
} catch (error) {
	console.log(error.name);
}
console.heritage = 1;
function unreadDerived(Base) {
	class UnknownHeritage extends Base {
		[counter.another++]() {}
	}
}
try {
	unreadDerived(console.heritage);
} catch (error) {
	console.log(error.name);
}
var keyObject = {
	toString: function () {
		console.log("key");
		return "method";
	}
};
class ObjectKey {
	[keyObject]() {}
}
class StaticKey {
	static [counter.another++]() {}
}
try {
	class InvalidHeritage extends [void 0][0] {
		[counter.another++]() {}
	}
} catch (error) {
	console.log(error.name);
}
