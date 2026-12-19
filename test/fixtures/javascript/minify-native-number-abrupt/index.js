try {
 console.log((1.23).toFixed(-1));
 console.log("unreached-fixed");
} catch (error) {
 console.log("fixed", error.name);
}
try {
 (1.23).toExponential(-2);
 console.log("unreached-exponential");
} catch (error) {
 console.log("exponential", error.name);
}
try {
 (1.23).toPrecision(-1);
 console.log("unreached-precision");
} catch (error) {
 console.log("precision", error.name);
}
console.log("after-catches");
