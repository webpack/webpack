export function probe(handler) {
	try {
		handler(function () {
			var picked = (function (key) { switch (key) { case delete (0, "unused") < ("text" && Infinity): return "matched"; } return "missed"; })(true);
			console.log(picked);
		});
	} catch (error) { console.log(error.message); }
}
