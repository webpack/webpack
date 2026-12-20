(function () {
	const profile = { unit: "items", recordLabel: "review" };
	const labels = { title: "Revenue", unit: profile.unit, recordLabel: profile.recordLabel };
	console.log(labels.unit === "USD" ? "currency" : "unit", labels.recordLabel, labels.title);
})();
(function () {
	const written = { unit: "items" };
	written.unit = "hours";
	const copy = { unit: written.unit };
	console.log(copy.unit, copy.unit);
})();
(function () {
	const handed = { unit: "items" };
	globalThis.handed = handed;
	const copy = { unit: handed.unit };
	console.log(copy.unit, copy.unit);
})();
