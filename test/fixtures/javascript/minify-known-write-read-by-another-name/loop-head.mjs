function head() { var width = 1.5; for (const whole = (width |= 0); width < 2; width++) { whole; console.log("head", width); } return width; }
console.log(head());
