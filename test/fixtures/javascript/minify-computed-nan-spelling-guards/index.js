function quotient(value) { return value / Math.sqrt(-2); }
function exponent(value) { return Math.sqrt(-2) ** value; }
function member() { return Math.sqrt(-2).toString(); }
function product(value) { return value * Math.sqrt(-2); }
console.log(Number.isNaN(quotient(1)), exponent(0), Number.isNaN(exponent(1)));
console.log(member(), Number.isNaN(product(2)));
try { new (Math.sqrt(-2))(); } catch (error) { console.log(error.name); }
