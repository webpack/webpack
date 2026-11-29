function tried(log) {
	L: {
		try {
			log("try");
		} finally {
			;
		}
	}
	log("after");
}
tried(console.log);
