(function (zero, one) {
	console.log(arguments[20], arguments["20"], arguments[4294967295], arguments["4294967295"]);
	console.log(arguments["01"], arguments["-0"], arguments["9007199254740993"]);
})("zero", "one");
