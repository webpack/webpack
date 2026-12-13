function mapped(value) {
	for (var saved; (saved = value), Reflect.set(arguments, 0, 5) && saved !== value; )
		return true;
	return false;
}
console.log(mapped(1));
