var log = [];
function make(value) {
	log.push(value);
	return value;
}
function readAfter(flag, value) {
	if (flag) value = make(1);
	else value = make(2);
	return value;
}
function parse(text, context) {
	var match;
	if (text.charAt(0) === "<") match = [null, text, null];
	else match = /^#(\w+)$/.exec(text);
	if (match && (match[1] || !context)) log.push(match[1]);
	return match;
}
console.log(readAfter(1), readAfter(0), parse("#id"), parse("<a>"), log.join());
