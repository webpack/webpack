function choose(value) {
 switch (--value) { case 1: return "hit"; }
 return "miss";
}
console.log(choose(2), choose(5));
