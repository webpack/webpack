function missing(holder) {
	return typeof holder.value > "u";
}
function present(holder) {
	return typeof holder.value < "u";
}
function swapped(holder) {
	return ["u" < typeof holder.value, "u" > typeof holder.value];
}
function paired(value) {
	return typeof value < "u" && value !== null;
}
function undeclared() {
	return [typeof notDeclaredAnywhere > "u", "u" > typeof notDeclaredAnywhere];
}
var holders = [{}, { value: undefined }, { value: null }, { value: 0 }];
console.log(
	holders.map(missing),
	holders.map(present),
	holders.map(swapped),
	[undefined, null, 0].map(paired),
	undeclared()
);
