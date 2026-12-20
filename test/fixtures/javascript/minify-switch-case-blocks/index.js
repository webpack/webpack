function choose(value) {
	switch (value) {
		default: {
			console.log("default");
			break;
		}
		case 1: {
			console.log("one");
			break;
		}
	}
}
this.choose = choose;
choose(0);
choose(1);
