var out = {};
var log = [];
function precache(fiber, textNode) {
	// Comparing before this runs would read the old value.
	textNode.nodeValue = fiber.cached;
}
function warn(textNode, text) {
	log.push(["warn", textNode.nodeValue, text]);
}
(function () {
	function differs(textNode, text) {
		var isDifferent = textNode.nodeValue !== text;
		return isDifferent;
	}
	function hydrate(textNode, text, fiber) {
		precache(fiber, textNode);
		return differs(textNode, text);
	}
	out.exports = function (fiber) {
		var textNode = fiber.stateNode;
		var text = fiber.memoizedProps;
		if (hydrate(textNode, text, fiber)) {
			warn(textNode, text);
		}
	};
})();
out.exports({ stateNode: { nodeValue: "a" }, memoizedProps: "b", cached: "b" });
out.exports({ stateNode: { nodeValue: "b" }, memoizedProps: "b", cached: "c" });
console.log(JSON.stringify(log));
