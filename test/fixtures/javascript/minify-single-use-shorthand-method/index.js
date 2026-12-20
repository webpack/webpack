(function () {
	async function report({ value }) {
		try {
			console.log(value);
		} catch (error) {
			console.log(error);
		}
	}
	const methods = {
		report,
		get unused() {
			throw Error("getter must not run");
		}
	};
	methods.report({ value: 1 });
})();

(function () {
	function readReceiver() {
		console.log(this.value);
	}
	const receiver = { readReceiver, value: 2 };
	receiver.readReceiver();
})();

(function () {
	function invoke() {
		console.log("called");
	}
	const outsideMethods = {
		invoke,
		get invoked() {
			console.log("escaped");
		}
	};
	outsideMethods.invoke();
	console.log(outsideMethods.invoked);
})();

(function () {
	replaceable = function () {
		console.log(this.value);
	};
	function replaceable() {
		console.log("original");
	}
	const replacement = {
		replaceable,
		get value() {
			return "replacement receiver";
		}
	};
	replacement.replaceable();
})();
