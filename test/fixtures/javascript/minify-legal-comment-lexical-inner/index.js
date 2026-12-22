//! A
const a = (/*! INNER */ console.log("a"), 2);
//! B
const b = a + 3; //! AFTER
console.log(a, b);
