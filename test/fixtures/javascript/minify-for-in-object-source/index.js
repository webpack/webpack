{
	var name = "name1";
	const source = { foo: 1 };
	name = "name2";
	for (var name in source) console.log(name);
	console.log(name);
}
{
	const source = { bar: 1 };
	name = "name3";
	for (name in source) console.log(name);
	console.log(name);
}
{
	let key = "outer";
	const source = { [key]: 1 };
	for (let key in source) console.log(key);
}
{
	const source = { first: 1 };
	let seen = "";
	seen = "before";
	for (let seen in source) console.log(seen);
	console.log(seen);
}
