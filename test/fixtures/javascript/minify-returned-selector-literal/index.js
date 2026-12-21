function select() {
	const make = key => data => data[key];
	const read = make("item");
	const value = read({ item: 100 });
	console.log(value);
}
select();
select();
