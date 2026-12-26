function show(value) {
	console.log(String(value));
	return value;
}
function returned() {
	var unread = show("first");
	function inner() {
		show("inner");
		return void unread;
	}
	return inner();
}
show(returned());
function passed() {
	var unread = show("second");
	function inner() {
		show("inner");
		return void unread;
	}
	show(inner());
}
passed();
passed();
function alone() {
	var unread = show("third");
	function inner() {
		return void unread;
	}
	show(inner());
}
alone();
alone();
function held() {
	var unread = show("fourth"),
		count = 1;
	function inner() {
		count = show(2);
		return void unread;
	}
	return [inner(), count];
}
show(held());
show(held());
