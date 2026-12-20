it("should hand a path tap every parser API by node id", () => {
	expect(require("./probe")).toEqual({
		statementPath: ["ExpressionStatement"],
		prevStatement: "VariableDeclaration",
		directive: "use strict",
		notDirective: "none",
		root: "Identifier:chain",
		chain: { members: ["c", "b", "a"], object: "Identifier", ranges: 3 },
		callNode: "CallExpression",
		declared: ["d:true"],
		destructuring: "number",
		walkedMembers: ["chain.a.b", "chain.a", "swapped"],
		string: "ab",
		notString: "MemberExpression is not supported as parameter for require",
		sameAsObjects: true,
		calculated: [
			"ab:false:false",
			":true:a|b",
			"a:true:false",
			":true:false",
			":true:a|b|c",
			":true:false",
			":true:false"
		],
		estreeObjects: 0,
		statementPathLive: true,
		prevStatementKept: true,
		statementLevelAfterLegacy: true,
		swappedChildCompared: true,
		statementLevelWithoutTree: true,
		idsOutsideWalk: [[], 0]
	});
});
