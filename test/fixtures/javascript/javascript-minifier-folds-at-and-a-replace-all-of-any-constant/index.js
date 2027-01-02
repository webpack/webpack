console.log("abc".at(0), "abc".at(-1), "abc".at(1.5), "abc".at("2"), "abc".at());
console.log("abc".at(3), "abc".at(-4), "abc".at(NaN));
console.log("a1b1".replaceAll(1, 2), "undefined!".replaceAll(undefined, null));
console.log("aaa".replaceAll("a", "$&b"), "aaa".replaceAll("", "-"));
console.log(typeof "a b c".replaceAll(" ", "a long separator"));
console.log(!"a b c".replaceAll(" ", "a long separator"));
console.log("a b".replaceAll(" ", "a long separator") === "aa long separatorb");
// A function or an expression may run code.
console.log("aaa".replaceAll("a", () => "c"), "aaa".replaceAll(/a/g, "d"));
console.log("abc".at({ valueOf: () => 1 }));
