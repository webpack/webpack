(function () {
	function attempt(run) {
		try {
			return run();
		} catch (error) {
			return error.name;
		}
	}
	const arrow = makeArrow();
	console.log(
		attempt(read),
		attempt(guardInBranch),
		attempt(guardInNested),
		attempt(arrow)
	);
	const labels = { title: "Revenue", recordLabel: "review" };
	const branchLabels = { title: "Cost", recordLabel: "draft" };
	const nestedLabels = { title: "Profit", recordLabel: "final" };
	const arrowLabels = { title: "Loss", recordLabel: "open" };
	function read() {
		return [labels.title, labels.recordLabel, labels.recordLabel];
	}
	function guardInBranch() {
		if (Math.random() > 2) branchLabels.title;
		return branchLabels.recordLabel + branchLabels.recordLabel;
	}
	function guardInNested() {
		nestedLabels.title;
		return inner();
		function inner() {
			return nestedLabels.recordLabel;
		}
	}
	function makeArrow() {
		return () => [
			arrowLabels.title,
			arrowLabels.recordLabel,
			arrowLabels.recordLabel
		];
	}
	console.log(read(), guardInBranch(), guardInNested(), arrow());
})();
