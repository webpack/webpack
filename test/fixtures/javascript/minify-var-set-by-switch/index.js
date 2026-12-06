function chosen(node) {
	var kind;
	switch (node.tag) {
		case 5:
			kind = "five";
			break;
		default:
			kind = "other";
	}
	return kind;
}
function chosenLet(node) {
	let kind;
	switch (node.tag) {
		case 5:
			kind = "five";
			break;
		default:
			kind = "other";
			break;
	}
	return kind;
}
function fallsThrough(node) {
	var kind;
	switch (node.tag) {
		case 5:
			kind = "five";
		default:
			kind = "other";
	}
	return kind;
}
console.log(chosen({ tag: 5 }), chosen({}), chosenLet({ tag: 5 }), chosenLet({}), fallsThrough({ tag: 5 }));
