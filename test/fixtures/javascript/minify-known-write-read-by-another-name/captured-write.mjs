function captured() { var width = 1.5; const whole = (width |= 0); whole; function overwrite() { width = 5; } overwrite(); return width; }
console.log(captured());
