function run(ready, i) {
	if (ready) {
		console.log(i);
		i++;
	}
	for (; i < 3; i++) console.log(i);
}
run(true, 1);
run(false, 2);
