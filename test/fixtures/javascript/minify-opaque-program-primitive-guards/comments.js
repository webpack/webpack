const id = (value) => value;
console.log(id(/*! function */ (value) => value + 1)(1));
console.log(id((value) => value + /*! return */ 1)(1));
console.log(id((value) => value + 1)(/*! argument */ 1));
console.log(/*! call */ id((value) => value + 1)(1));
console.log("after");
