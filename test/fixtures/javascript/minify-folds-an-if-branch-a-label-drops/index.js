var log = [];
function check(value) {
	log.push("check");
	return value;
}
if (check(1)) labeled: log.push("then");
else log.push("else");
if (check(0)) log.push("then");
else other: log.push("else");
if (check(1)) outer: inner: log.push("nested");
else log.push("not nested");
if (check(1)) /*! kept */ commented: log.push("commented");
else log.push("not commented");
console.log(log.join());
