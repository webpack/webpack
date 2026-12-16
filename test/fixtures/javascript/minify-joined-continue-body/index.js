function run(test, skip, hit) {
	while (test()) {
		hit("test");
		if (skip()) continue;
		else hit("body");
		hit("end");
	}
}
let index = 0;
run(() => ++index <= 3, () => index === 2, value => console.log(value));
