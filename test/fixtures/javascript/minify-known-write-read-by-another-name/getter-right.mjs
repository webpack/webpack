function getter() { var width = 1.5; const object = { get value() { console.log("get-right"); return 2; } }; const whole = (width *= object.value); whole; return width; }
console.log(getter());
