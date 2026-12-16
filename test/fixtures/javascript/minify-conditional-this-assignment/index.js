class Base {}
class Child extends Base {
	constructor(enabled) {
		globalThis.runWithReceiver(() => {
			super();
			test(enabled) ? this.key = 1 : this.key = 2;
		});
	}
}
globalThis.runWithReceiver = function (callback) {
	callback();
};
function test(enabled) {
	console.log("test");
	return enabled;
}
console.log(new Child(true).key, new Child(false).key);
try {
	new class extends Base {
		constructor() {
			test(true) ? this.key = 1 : this.key = 2;
			super();
		}
	}();
} catch (error) {
	console.log(error.name);
}
