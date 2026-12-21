function compare() {
	const value = () => null;
	const read = () => value;
	console.log(read() === read(), read() !== read());
}
compare();
compare();
