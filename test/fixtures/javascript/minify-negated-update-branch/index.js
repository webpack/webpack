function run(first, count) {
	if (first) console.log("first");
	else if (!--count) console.log("zero");
	console.log(count);
}
run(true, 1);
run(false, 1);
run(false, 2);
