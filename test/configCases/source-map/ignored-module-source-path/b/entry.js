require("../index");

module.exports = [
	require("ignored-module"),
	require("./ignored-local"),
	require("./sub")
];
