function splitLength() {
	const s = "a,b";
	return s.split(",").length;
}
function splitIndex() {
	const s = "a,b";
	return s.split(",")[1];
}
function splitLimit() {
	const s = "a,b";
	return s.split(",", 1)[0];
}
function splitIndexLength() {
	const s = "a,b";
	return s.split(",")[1].length;
}
function splitJoin() {
	const s = "a,b";
	return s.split(",").join("-");
}
function splitTemplate() {
	const s = `a,b`;
	return s.split(",")[1];
}
function splitTemplateDirect() {
	return `a,${"b"}`.split(",")[1];
}
function splitTemplateDynamic(x) {
	const s = `a,${x}`;
	return s.split(",")[1];
}
function splitCompare() {
	const s = "a,b";
	return s.split(",")[1] === "b";
}
console.log(
	splitLength(),
	splitIndex(),
	splitLimit(),
	splitIndexLength(),
	splitJoin(),
	splitTemplate(),
	splitTemplateDirect(),
	splitTemplateDynamic("b"),
	splitCompare()
);
