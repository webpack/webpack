// What opens the statement a loop's test prints as keeps its parentheses.
var log = [];
function hit(value) {
	log.push(value);
	return value;
}
var held, listed;
while (({ held } = { held: hit(1) }) && hit(held)) {
	break;
}
for (; ({ held } = { held: hit(2) }) && hit(held); ) {
	break;
}
while (([listed] = [hit(3)]) && hit(listed)) {
	break;
}
console.log(log.join(), held, listed);
