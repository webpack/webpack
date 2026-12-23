var savedParseFloat = parseFloat;
parseFloat = function (value) {
 console.log("override", value);
 return 41;
};
console.log(parseFloat("3.333333333333333333333333"));
parseFloat = savedParseFloat;
