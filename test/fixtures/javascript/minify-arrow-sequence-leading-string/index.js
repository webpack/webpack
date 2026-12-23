// Joined into the value an arrow returns, a string is no statement.
var called = (value) => { ; "use strict"; console.log(value); return function () { return this === undefined; }(); };
var alone = (value) => { ; "use strict"; return value; };
console.log(called("called"), alone("alone"));
