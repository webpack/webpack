unknown(Object.keys({ ...{ a: 1 } }).join());
console.log(
	"inside",
	(function () {
		return Object.keys({ ...{ b: 1 } }).join();
	})()
);
var receiver = {
	read: function (value) {
		console.log("receiver", this === receiver, value);
	}
};
receiver.read(Object.keys({ ...{ c: 1 } }).join());
try {
	noncallable(Object.keys({ ...{ d: 1 } }).join());
} catch (error) {
	console.log("noncallable", error.name);
}
