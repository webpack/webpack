function coerced() { var width = { valueOf() { console.log("coerce-left"); return 1.5; } }; const whole = (width *= 2); whole; return width; }
console.log(coerced());
