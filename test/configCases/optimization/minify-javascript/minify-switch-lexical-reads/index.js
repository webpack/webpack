function c(x) {
	switch (x) {
		case 1:
			let z = 6;
		case 2:
			try {
				z;
			} catch (e) {
				console.log("tdz");
			}
	}
}
c(2);
c(1);

it("should preserve minified program behavior", () => {
	expect(console.read()).toEqual(["tdz"]);
});
