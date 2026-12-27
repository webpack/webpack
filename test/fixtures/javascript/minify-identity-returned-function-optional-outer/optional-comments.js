const forward = (value) => value;
console.log(forward(/*! retained optional body */ (value) => value + 1)?.(1));
