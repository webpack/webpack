function* steps() {
	(yield) ? yield : yield;
	return "done";
}
const iterator = steps();
console.log(iterator.next(), iterator.next(true), iterator.next(42));
