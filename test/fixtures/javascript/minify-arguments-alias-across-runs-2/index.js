function mapped(value) {
	for (var saved; (saved = value), Reflect.set(argumentz, 0, 5) && saved !== value; )
		return true;
	return false;
}
var argumentz = [1];
console.log(mapped(1));
