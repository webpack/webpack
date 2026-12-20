function skipSmall() {
	rows: for (var index = 0; index < 5; ++index) {
		if (index < 3) continue rows;
		console.log(index);
	}
}
skipSmall();
