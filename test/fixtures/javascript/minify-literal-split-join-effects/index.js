console.log(
	"separator",
	"a_b"
		.split({
			toString() {
				console.log("convert separator");
				return "_";
			}
		})
		.join("-")
);
console.log(
	"limit",
	"a_b"
		.split("_", {
			valueOf() {
				console.log("convert limit");
				return 1;
			}
		})
		.join("-")
);
console.log(
	"getter",
	{
		get text() {
			console.log("get");
			return "a_b";
		}
	}.text
		.split("_")
		.join("-")
);
globalThis.optionalSplitJoin = (value) => value?.split("_")?.join("-");
console.log(
	"optional",
	globalThis.optionalSplitJoin(null),
	globalThis.optionalSplitJoin("a_b")
);
console.log(
	"computed",
	"a_b"
		[(console.log("split key"), "split")]("_")
		[(console.log("join key"), "join")]("-")
);
console.log(
	"spread",
	"a_b"
		.split(
			...(function* () {
				console.log("spread args");
				yield "_";
			})()
		)
		.join("-")
);
try {
	console.log(
		"a_b"
			.split("_", {
				valueOf() {
					throw 23;
				}
			})
			.join("-")
	);
} catch (error) {
	console.log("throw", error);
}
