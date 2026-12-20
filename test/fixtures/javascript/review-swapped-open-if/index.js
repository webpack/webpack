function run(test, inner, item) {
	if (!test) {
		while (item.first--) console.log("first");
		while (item.second--) console.log("second");
	} else {
		if (inner) while (item.third--) console.log("third");
	}
}
run(true, false, { first: 1, second: 1, third: 1 });
run(true, true, { first: 1, second: 1, third: 1 });
run(false, false, { first: 1, second: 1, third: 1 });
run(false, true, { first: 1, second: 1, third: 1 });
