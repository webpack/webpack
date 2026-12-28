function choose(value) {
 switch (--value) { case 1: return "hit"; }
 /* ordinary exit owner */
 return "miss";
}
console.log(choose(2), choose(5));
