function twice() { var width = 1.5; const whole = (width |= 0); whole; console.log("read", whole); return width; }
console.log(twice());
