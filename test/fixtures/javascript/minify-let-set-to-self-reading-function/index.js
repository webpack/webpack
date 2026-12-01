function selfReader() {
	let reader;
	reader = () => reader;
	console.log(reader() === reader, reader.name);
}
selfReader();
