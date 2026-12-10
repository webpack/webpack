function missing(request) {
	return "Cannot find module '" + request + "'";
}
const plain = "plain";
const joined = "prefix-".concat(Math.random() < 2);
const lines = "a\nb\nc\nd\ne\nf\ng\nh\ni\nj";
const written = `kept ${plain}`;
console.log(missing("./x"), plain, joined, lines, written);
