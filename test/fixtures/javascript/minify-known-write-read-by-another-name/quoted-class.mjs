var log = [];
function truncated() {
	var width = 1.5;
	const whole = (width |= 0);
	log.push(String(whole));
	return width;
}
function doubled() {
	var width = 1.5;
	const twice = (width *= 2);
	return String(twice) + width;
}
function unread() {
	var width = 1.5;
	const whole = (width |= 0);
	whole;
	return width;
}
function alone() {
	var width = 1.5;
	const whole = (width |= 0);
	return String(whole);
}
log.push(truncated(), doubled(), unread(), alone());
console.log(log.join("|"));

var b = 3;
globalThis.contextValue = 1;
var noncallable = 0;
(class { static { let unused = b; } });
var config = +globalThis.contextValue;
try {
    noncallable(function(first, second, third, fourth, fifth, sixth, seventh, eighth) {
        console.log(config, first, second, third, fourth, fifth, sixth, seventh, eighth);
    });
} catch (error) {
    console.log(error.name, error.message);
}
console.log(config);
