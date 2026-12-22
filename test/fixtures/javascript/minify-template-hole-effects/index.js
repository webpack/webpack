function text() {
	console.log("text");
	return "q";
}
console.log(`a${text()}`[9]);
String.prototype[9] = "prototype";
console.log(`a${"q"}`[9]);
delete String.prototype[9];
