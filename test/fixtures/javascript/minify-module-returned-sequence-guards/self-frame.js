function retained(unused) {
	return (console.log("self"), retained);
}
console.log(retained().length);
