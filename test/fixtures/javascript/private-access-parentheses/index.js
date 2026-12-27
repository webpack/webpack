class C {
	#x;
	m() {
		({ a: 1 }).#x = 2;
		(function () {}).#x = 2;
		(class {}).#x = 2;
		return () => ({ a: 1 }).#x;
	}
}
