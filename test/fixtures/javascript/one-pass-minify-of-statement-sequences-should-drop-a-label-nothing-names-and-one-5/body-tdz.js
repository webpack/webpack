L: for (let i = 0; i < 1; i++) {
	switch (later) {
		case 1:
			break L;
		default:
			console.log(i);
	}
	let later = 1;
}
