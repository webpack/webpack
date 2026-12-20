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
		attempt(arrow),
		attempt(readShort),
		attempt(readInBranch),
		attempt(readInClass),
		attempt(readFirst),
		attempt(readSecond)
	);
	const labels = { title: "Revenue", recordLabel: "review" };
	const branchLabels = { title: "Cost", recordLabel: "draft" };
	const nestedLabels = { title: "Profit", recordLabel: "final" };
	const arrowLabels = { title: "Loss", recordLabel: "open" };
	const shortLabels = { title: "S", recordLabel: "r" };
	const shortFirst = shortLabels.recordLabel;
	const branchOnlyLabels = { title: "Up", recordLabel: "row" };
	const classLabels = { title: "Down", recordLabel: "cell" };
	const pairLabels = { title: "Left", recordLabel: "edge" };
	function readInBranch() {
		return [
			Math.random() > 2 ? branchOnlyLabels.title : 0,
			branchOnlyLabels.recordLabel
		];
	}
	function readInClass() {
		return [
			new (class {
				constructor() {
					this.value = classLabels.title;
				}
			})().value,
			classLabels.recordLabel
		];
	}
	function readFirst() {
		return pairLabels.title;
	}
	function readSecond() {
		return [pairLabels.title, pairLabels.recordLabel, pairLabels.recordLabel];
	}
	function readShort() {
		return [shortLabels.title, shortLabels.recordLabel];
	}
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
	console.log(read(), guardInBranch(), guardInNested(), arrow(), readShort(), shortFirst);
	console.log(readInBranch(), readInClass(), readFirst(), readSecond());
})();
