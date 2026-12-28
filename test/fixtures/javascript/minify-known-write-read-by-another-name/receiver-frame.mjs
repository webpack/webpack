function kept() { var width = 1.5; const whole = (width |= 0); whole; return [width, this.flag]; }
var owner = { flag: 7, run: kept };
console.log(owner.run());
