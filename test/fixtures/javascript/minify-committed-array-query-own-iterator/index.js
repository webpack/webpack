var list = [4, 5];
list[Symbol.iterator] = function* () {
	console.log("own-iterator");
	yield 9;
	yield 8;
};
console.log([...list, 2][1]);
