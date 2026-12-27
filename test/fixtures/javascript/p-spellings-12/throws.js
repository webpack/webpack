var number = (value) => +value;
console.log(number("4"), number("bad"));
try {
	number(1n);
} catch (error) {
	console.log(error.name, error.message);
}
try {
	number(Symbol("x"));
} catch (error) {
	console.log(error.name, error.message);
}
var relation = (left, right) => left in right;
try {
	relation("x", null);
} catch (error) {
	console.log(error.name);
}
var authored = (value) => {
	if (value) throw new Error("fixed variable scalar message");
	return 0;
};
try {
	authored(1);
} catch (error) {
	console.log(error.name, error.message);
}
console.log(authored(0));
