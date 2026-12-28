var log = [];
function mark(value) { log.push("arg:" + value); return value; }
function unread() { var width = 1.5; const whole = (width |= 0); whole; return width; }
log.push(unread(mark("first"), mark("second")));
console.log(log.join("|"));
