function knownLocal() {
	class LocalBase {}
	class LocalDiscarded extends LocalBase {}
	console.log("local", Object.getOwnPropertyDescriptor(LocalBase, "prototype").writable);
}
knownLocal();

function beforeInitialization() {
	function before() {
		class EarlyDiscarded extends Later {}
	}
	try {
		before();
	} catch (error) {
		console.log("early", error.name);
	}
	class Later {}
	console.log("later", Object.getOwnPropertyDescriptor(Later, "prototype").writable);
}
beforeInitialization();

function overwritten() {
	class Changed {}
	Changed = undefined;
	try {
		class WrittenDiscarded extends Changed {}
	} catch (error) {
		console.log("written", error.name);
	}
}
overwritten();

function proxied() {
	const reads = [];
	const Wrapped = new Proxy(class {}, {
		get(target, key) {
			reads.push(key);
			return Reflect.get(target, key);
		}
	});
	class ProxyDiscarded extends Wrapped {}
	console.log("proxy", reads.join(","));
}
proxied();

function invalidFunction() {
	function Base() {}
	Base.prototype = 1;
	try {
		class InvalidDiscarded extends Base {}
	} catch (error) {
		console.log("prototype", error.name);
	}
}
invalidFunction();

try {
	class MissingDiscarded extends [void 0][0] {}
} catch (error) {
	console.log("missing", error.name);
}

class GlobalBase {}
class GlobalDiscarded extends GlobalBase {}
