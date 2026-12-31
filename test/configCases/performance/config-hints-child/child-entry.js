module.exports = [
	CHILD_FLAG,
	require("child-aliased"),
	require("child-external"),
	() => import("remote/module")
];
