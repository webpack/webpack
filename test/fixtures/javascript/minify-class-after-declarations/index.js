class Retained {
	value() {
		return word;
	}
}
class Word {
	value() {
		return word;
	}
}
const word = "yes";
console.log(new Retained().value(), new Word().value());
class Name {}
const prefix = Object.keys({});
console.log(prefix, prefix, new Name().constructor.name);
