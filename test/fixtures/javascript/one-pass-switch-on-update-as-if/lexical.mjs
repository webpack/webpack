function lexical(value) {
 switch (--value) { case 1: let word = "hit"; return word; }
 return "miss";
}
console.log(lexical(2), lexical(5));
