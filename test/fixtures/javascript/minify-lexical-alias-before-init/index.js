console.checkLexicalAlias = function (value) {
	try {
		console.log(typeof alias, delete alias);
	} catch (error) {
		console.log(error.name);
	}
	let alias = value;
	return alias;
};
console.log(console.checkLexicalAlias(7));
delete console.checkLexicalAlias;
