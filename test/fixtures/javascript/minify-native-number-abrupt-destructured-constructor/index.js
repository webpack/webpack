const { constructor: C } = function () {};
C("Number.prototype.toFixed=function(){return 19}")();
(1).toFixed(-1);
console.log("tail");
