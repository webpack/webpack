(function (input) {
	var phrase = "phrase // with a quote";
	(phrase === input.v || "production" === "development") && console.log("matched");
})({ v: String(Math.random() > 2) });
console.log("done");
