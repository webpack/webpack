if (typeof String.prototype.replaceAll === "function") {
	console.log(JSON.stringify("😀😀".replaceAll("", "-")));
	console.log(JSON.stringify("😀".replaceAll("", "-")));
	console.log(JSON.stringify("😀😀".replaceAll("😀", "-")));
	console.log(JSON.stringify("😀😀".replaceAll("", "$&")));
}
