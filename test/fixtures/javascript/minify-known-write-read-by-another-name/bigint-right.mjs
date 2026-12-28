function mixed() { var width = 1.5; const whole = (width *= 2n); whole; return width; }
try { console.log(mixed()); } catch (error) { console.log("bigint-right", error.name, error.message); }
