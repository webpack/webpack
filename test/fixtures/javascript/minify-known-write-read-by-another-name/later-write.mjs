function changed() { var width = 1.5; const whole = (width |= 0); whole; function read() { console.log("later-ran"); return 5; } width = read(); return width; }
console.log(changed());
