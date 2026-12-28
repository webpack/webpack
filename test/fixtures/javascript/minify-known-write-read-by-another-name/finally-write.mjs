function final() { var width = 1.5; const whole = (width |= 0); whole; try { console.log("try", width); } finally { width = 5; console.log("finally", width); } return width; }
console.log(final());
