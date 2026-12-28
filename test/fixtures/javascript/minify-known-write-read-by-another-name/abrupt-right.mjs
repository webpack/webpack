function abrupt() { var width = 1.5; function fail() { console.log("rhs-ran"); throw new Error("owned compound RHS"); } const whole = (width *= fail()); whole; return width; }
try { console.log(abrupt()); } catch (error) { console.log("abrupt", error.name, error.message); }
