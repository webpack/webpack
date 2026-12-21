console.checkDirectLexicalAlias = function (value) {
	try {
		console.log("direct", alias);
	} catch (error) {
		console.log("direct", error.name);
	}
	let alias = value;
	return alias;
};
console.log(console.checkDirectLexicalAlias(7));

console.checkConstLexicalAlias = function (value) {
	try {
		console.log("const typeof", typeof alias);
	} catch (error) {
		console.log("const typeof", error.name);
	}
	const alias = value;
	return alias;
};
console.log(console.checkConstLexicalAlias(7));

console.checkDeletedLetAlias = function (value) {
	console.log("delete let", delete alias);
	let alias = value;
	return alias;
};
console.log(console.checkDeletedLetAlias(7));

console.checkDeletedConstAlias = function (value) {
	console.log("delete const", delete alias);
	const alias = value;
	return alias;
};
console.log(console.checkDeletedConstAlias(7));

console.checkNestedAliasBefore = function (value) {
	function read() {
		return alias;
	}
	try {
		console.log("nested before", read());
	} catch (error) {
		console.log("nested before", error.name);
	}
	let alias = value;
	return read();
};
console.log(console.checkNestedAliasBefore(7));

console.checkNestedAliasAfter = function (value) {
	const alias = value;
	const read = () => alias;
	return read();
};
console.log("nested after", console.checkNestedAliasAfter(7));

console.checkLetThisAlias = function () {
	try {
		console.log("let this", alias.value);
	} catch (error) {
		console.log("let this", error.name);
	}
	let alias = this;
	return alias.value;
};
console.log(console.checkLetThisAlias.call({ value: 7 }));

console.checkConstThisAlias = function () {
	try {
		console.log("const this", typeof alias);
	} catch (error) {
		console.log("const this", error.name);
	}
	const alias = this;
	return alias.value;
};
console.log(console.checkConstThisAlias.call({ value: 7 }));

console.checkArgumentsAlias = function (value) {
	let alias = value;
	arguments[0] = 9;
	return alias;
};
console.log("arguments", console.checkArgumentsAlias(7));

console.checkEvalAlias = function (value) {
	let alias = value;
	eval("alias=9");
	return alias;
};
console.log("eval", console.checkEvalAlias(7));

delete console.checkDirectLexicalAlias;
delete console.checkConstLexicalAlias;
delete console.checkDeletedLetAlias;
delete console.checkDeletedConstAlias;
delete console.checkNestedAliasBefore;
delete console.checkNestedAliasAfter;
delete console.checkLetThisAlias;
delete console.checkConstThisAlias;
delete console.checkArgumentsAlias;
delete console.checkEvalAlias;
