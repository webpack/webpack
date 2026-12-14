var originalIterator = Array.prototype[Symbol.iterator];
Array.prototype[Symbol.iterator] = function* () {
	console.log("iterator");
	yield 7;
};

class Base {
	constructor(value) { console.log("value", value); }
}
class Rest extends Base {
	constructor(...values) { super(...values); }
}
new Rest(1);
Array.prototype[Symbol.iterator] = originalIterator;

var iteratorPrototype = Object.getPrototypeOf([][Symbol.iterator]());
var originalNext = iteratorPrototype.next;
iteratorPrototype.next = function () {
	var result = originalNext.call(this);
	console.log("next", result.done);
	if (!result.done) result.value = 9;
	return result;
};
class Arguments extends Base {
	constructor() { super(...arguments); }
}
new Arguments(2);
iteratorPrototype.next = originalNext;

class Default extends Base {}
new Default(3);
