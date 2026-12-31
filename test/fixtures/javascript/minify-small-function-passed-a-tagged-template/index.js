function same(value) {
	return value;
}
function tag(strings) {
	console.log(strings.raw.join());
}
var made;
{
	class Tagged {
		text = /*#__PURE__*/ same(
			(function () {
				tag`\${`;
			})()
		);
	}
	made = Tagged;
}
(function () {
	/*#__PURE__*/ same;
})();
console.log(new made().text);
