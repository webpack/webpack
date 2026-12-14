"use strict";
(function (...rest) {
 rest = console.log("rest write");
 console.log("function");
})();
((value, ...rest) => {
 rest = value;
 console.log("arrow");
})(1);
try {
 let instance = new class {
  constructor(value, ...rest) {
   rest = value;
   console.log("constructor");
  }
 }(2);
 console.log(typeof instance);
} catch (error) {
 console.log(error.name);
}
(function (value, ...rest) {
 rest = value;
 console.log("read", rest);
})(3);
(function (...rest) {
 console.log("collected", rest.length);
})(1, 2);
