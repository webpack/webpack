console.log(parseFloat("1.999999999999999999999999"));
console.log(parseFloat("123456789012345678901.1234"));
console.log(parseFloat("1.000000000000000111001"));
console.log(parseFloat("9.999999999999999999999999"));
console.log(parseFloat("0.000000000000000000000000000000000000001"));
console.log(Object.is(parseFloat("-0.000000000000000000000000"), -0));
console.log(parseFloat("3.333333333333333333333333e1"));
console.log(parseFloat("3.333333333333333333333333tail"));
console.log(parseFloat("-3.333333333333333333333333"));
console.log(parseFloat({
 toString: function () {
  console.log("convert");
  return "3.333333333333333333333333";
 }
}));
(function (parseFloat) {
 console.log(parseFloat("3.333333333333333333333333"));
})(function () {
 return 42;
});
