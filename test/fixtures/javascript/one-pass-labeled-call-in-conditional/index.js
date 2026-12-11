function consequent(flag, item) {
	if (flag) {
		label: {
			(function () {
				let value = item.value;
				console.log(value, value);
			})();
		}
	} else console.log("other");
}
consequent(true, { value: 1 });
consequent(false, { value: 2 });
function alternate(flag, item) {
	if (flag) console.log("other");
	else {
		label: {
			(function () {
				let value = item.value;
				console.log(value, value);
			})();
		}
	}
}
alternate(true, { value: 3 });
alternate(false, { value: 4 });
