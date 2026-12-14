console.operand = {
	valueOf() {
		console.log("convert");
		return 2;
	}
};
1 < console.operand;
console.operand <= 3;
1 > console.operand;
console.operand >= 3;
console.relation = function () {
	let c = 0;
	c += 1;
	let b = c;
	b < console.operand;
	return 1;
};
console.log(console.relation());
console.operand == 2;
console.operand != 2;
console.operand == null;
console.operand != undefined;
console.operand === 2;
console.operand !== 2;
console.log("done");
