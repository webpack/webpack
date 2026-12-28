function big(value) { switch (--value) { case 1: return 1n; } return 2n; }
function object(value) { switch (--value) { case 1: return { hit: true }; } return { hit: false }; }
function regexp(value) { switch (--value) { case 1: return /hit/; } return /miss/; }
function omitted(value) { switch (--value) { case 1: return; } return "miss"; }
console.log(big(2), big(5), object(2), object(5), regexp(2), regexp(5), omitted(2), omitted(5));
