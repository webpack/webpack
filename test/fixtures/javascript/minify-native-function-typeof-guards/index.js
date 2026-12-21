function shadowed(Symbol) { return typeof Symbol; }
console.log(shadowed(42));
(function () { var Symbol = 1; console.log(typeof Symbol); })();
(function () { eval("var Symbol = 1"); console.log(typeof Symbol); })();
with ({ Symbol: 42 }) console.log(typeof Symbol);
(function () { Symbol = 1; console.log(typeof Symbol); })();
