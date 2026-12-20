const log = [];
function helper() {
	return log.push("never");
}
// One property set, or several, of a function nothing else reads.
function One() {
	return helper();
}
One.displayName = "One";
function Several(props) {
	return helper(props);
}
Several.displayName = "Several";
Several.propTypes = { a: 1 };
(Several.defaultProps = { a: 2 }), (Several.extra = log.push("value runs"));
class Plain {}
Plain.displayName = "Plain";
Plain.other = 1;
const Arrow = () => helper();
Arrow.displayName = "Arrow";
// A write held in an expression elsewhere keeps none of them.
let held;
if ((held = log.length) && held > 0) log.push(held);
// These stay: something reads the property, or a setter runs.
function Read() {}
Read.displayName = "Read";
log.push(Read.displayName);
function Inherits() {}
Inherits.__proto__ = {
	set late(value) {
		log.push(`setter ${value}`);
	}
};
Inherits.late = 1;
class Setter {
	static set first(value) {
		log.push(`first ${this.second} ${value}`);
	}
}
Setter.second = 2;
Setter.first = 1;
function Compound() {}
Compound.count = 1;
Compound.count += log.push("compound");
try {
	Early.displayName = "Early";
} catch (error) {
	log.push(error.name);
}
class Early {}
Early.other = 1;
console.log(log.join());
