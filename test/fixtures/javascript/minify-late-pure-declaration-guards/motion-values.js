function identity(value) {
	return value;
}
var alias = identity;
console.log(identity(1), alias(externalValue));
