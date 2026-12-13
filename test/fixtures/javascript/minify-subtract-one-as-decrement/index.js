(() => {
	let count = 3;
	const box = { value: 5 };
	count -= 1;
	box.value -= -1;
	const shown = [10 - (count -= 1), count > 0 && (box.value -= 1)];
	let text = "4";
	text -= 1;
	console.log(count, box.value, shown, text, (count -= 1).toFixed(1));
})();
