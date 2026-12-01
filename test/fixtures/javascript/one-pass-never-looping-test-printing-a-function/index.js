var seen = [];
while ([void function () { seen.push(1); }()] && 0);
for (; { a: void function () { seen.push(2); }(), b: seen.push(3) } && 0; );
console.log(seen);
