(function () {
	function differs(textNode, text) {
		var isDifferent = textNode.nodeValue !== text;
		return isDifferent;
	}
	function hydrate(textNode, text, fiber) {
		precache(fiber, textNode);
		return differs(textNode, text);
	}
	module.exports = function (fiber) {
		var textNode = fiber.stateNode;
		var text = fiber.memoizedProps;
		if (hydrate(textNode, text, fiber)) {
			warn(textNode, text);
		}
	};
})();
