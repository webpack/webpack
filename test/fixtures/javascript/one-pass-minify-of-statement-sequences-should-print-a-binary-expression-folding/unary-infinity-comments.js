console.log(/*! infinity-before */ -(2 / 0));
console.log(-(/*! infinity-inner */ (3 / 0) * 2));
console.log(-((3 / 0) * 2 /*! infinity-after */));
