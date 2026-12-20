function keep(object) {
	var value = (console.log("prefix"), 7);
	return object[value || missing()];
}
console.log(keep({ 7: "seven" }));
