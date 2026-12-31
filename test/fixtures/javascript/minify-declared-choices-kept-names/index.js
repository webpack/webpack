function named(value) { if (value) var chosen = function () {}; else chosen = () => {}; return console.log(chosen.name, chosen.name); }
function half(value) { if (value) var chosen = class {}; else chosen = 2; return console.log(chosen.name, chosen.name); }
for (const value of [0, 1]) { named(value); half(value); }
