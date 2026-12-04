var log = [];
class Base {
	plain = undefined;
	voided = void 0;
	static shared = void 0;
	#hidden = undefined;
	get = void 0;
	["computed"] = void 0;
	effect = void log.push("effect");
	read() {
		return this.#hidden;
	}
}
function shadowed(undefined) {
	return class {
		value = undefined;
	};
}
var made = new Base();
var Shadowed = shadowed(5);
console.log(
	Object.keys(made),
	"plain" in made,
	made.voided,
	Object.prototype.hasOwnProperty.call(Base, "shared"),
	made.read(),
	made.get,
	made.computed,
	new Shadowed().value,
	log
);
