function run(limit) {
	var total = 0;
	unused: for (var i = 0; i < limit; i++) total += i;
	total++;
	/*! keep */
	while (total < limit) total++;
	return total;
}
console.log(run(4), run(1));
