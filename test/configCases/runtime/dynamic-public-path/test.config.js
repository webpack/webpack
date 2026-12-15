"use strict";

module.exports = {
	moduleScope(scope) {
		const loadedScripts = [];
		scope.__loadedScripts = loadedScripts;
		if (scope.document && scope.document.head) {
			const origAppendChild = scope.document.head.appendChild.bind(
				scope.document.head
			);
			scope.document.head.appendChild = (el) => {
				if (el && typeof el.src === "string") {
					loadedScripts.push(el.src);
					el.src = el.src.replace(
						"https://dynamic.example.com/",
						"https://test.cases/path/"
					);
				}
				return origAppendChild(el);
			};
		}
	}
};
