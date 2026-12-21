function scan(text, pattern) {
	let match;
	while (match = pattern.exec(text)) {
		console.log(match.index);
	}
}
scan("abab", /b/g);
