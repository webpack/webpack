function between(value) {
 switch (--value) { case 1: return "hit"; }
 console.log("between");
 return "miss";
}
function existing(value) { if (--value === 1) return "hit"; return "miss"; }
console.log(between(2), between(5), existing(2), existing(5));
