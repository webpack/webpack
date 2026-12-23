function same(expected, actual) {
 if (expected !== actual) throw new Error("decimal result changed");
 console.log(actual);
}
same("0.00000000000000000010", (1e-19).toFixed(20));
same("0.00001000000000000", (0.00001).toFixed(17));
same("1.00000000000000000", (1).toFixed(17));
same("10000000000000128.00000000000000000000", (10000000000000128).toFixed(20));
same("-0.00000000000000000010", (-1e-19).toFixed(20));
same((1).toFixed(17), "1.00000000000000000");
