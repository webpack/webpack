function defaulted(value = 1) { var width = 1.5; const whole = (width |= 0); whole; return width + value; }
console.log(defaulted());
