var x = 3;
var a = 0;
if (!(false === x));
else console.log("false");
if (!(true === x));
else console.log("true");
if (!(!a === x));
else console.log("not a");
console.log(
	(function () {
		if (!(false === (x & 0))) {
		} else return "returned";
	})()
);
