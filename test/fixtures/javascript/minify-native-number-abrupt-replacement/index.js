var original = Number.prototype.toFixed;
try {
 Number.prototype.toFixed = function () { return "custom"; };
 console.log((1.23).toFixed(-1));
 console.log("after-replacement");
} finally { Number.prototype.toFixed = original; }
