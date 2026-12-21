console.laterSplitJoin = function (
	value = text.split("_").join("-"),
	text = "x_y"
) {
	return value;
};
try {
	console.log(console.laterSplitJoin(undefined, "x_y"));
} catch (error) {
	console.log("later", error.name);
}
console.selfSplitJoin = function (value = value.split("_").join("-")) {
	return value;
};
try {
	console.log(console.selfSplitJoin());
} catch (error) {
	console.log("self", error.name);
}
console.nestedLaterSplitJoin = function (
	value = (() => text.split("_").join("-"))(),
	text = "x_y"
) {
	return value;
};
try {
	console.log(console.nestedLaterSplitJoin(undefined, "x_y"));
} catch (error) {
	console.log("nested later", error.name);
}
console.nestedSelfSplitJoin = function (
	value = (() => value.split("_").join("-"))()
) {
	return value;
};
try {
	console.log(console.nestedSelfSplitJoin());
} catch (error) {
	console.log("nested self", error.name);
}
