function mixed() { var width = 2n; const whole = (width |= 0); whole; return width; }
try { console.log(mixed()); } catch (error) { console.log("bigint-left", error.name, error.message); }
