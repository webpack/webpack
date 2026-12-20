var pattern = /a+/g;
var copied = new RegExp(pattern, "i");
var same = new RegExp(pattern);
var fromText = new RegExp("^" + pattern.source + "$", "i");
var emptyFlags = new RegExp(pattern, "");
console.log(
	copied !== pattern,
	same !== pattern,
	copied.flags,
	fromText.test("AA"),
	emptyFlags !== pattern,
	emptyFlags.flags
);
