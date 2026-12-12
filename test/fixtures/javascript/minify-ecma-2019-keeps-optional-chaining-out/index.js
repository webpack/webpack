function read(object) {
	return object != null ? object.value : undefined;
}
function call(object) {
	if (object != null) object.run();
}
call({ run: function () { console.log("ran"); } });
call(null);
console.log(read({ value: 1 }), read(null));
