function countTo(limit) {
	var index = 0;
	outer: for (; index < limit; index++) console.log(index);
}
countTo(3);
