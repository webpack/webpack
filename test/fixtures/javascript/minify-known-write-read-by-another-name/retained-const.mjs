var log = [];
function retained() { var width = 1.5; const whole = (width |= 0); log.push(String(whole)); return width; }
console.log(retained(), log.join("|"));
