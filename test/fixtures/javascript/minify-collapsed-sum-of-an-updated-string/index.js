function digits(text) {
	text = (1).toFixed() + ((text += "") + 1);
	return [text];
}
function letters() {
	let text;
	text = "a" + ((text += "") + "b");
	return [text];
}
console.log(digits("x")[0], digits()[0], letters()[0]);
