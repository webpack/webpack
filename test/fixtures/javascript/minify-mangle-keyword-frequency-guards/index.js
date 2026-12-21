var e = 'outer';
{ const object = { foo: 1 }; console.log(e); for (const name in object) console.log(object[name]); }
{ const first = { a: 1 }; const second = { b: 2 }; for (let key in first) console.log(first[key], second.b); }
{ const unused = {}; console.log('kept'); }
if (false) { const dead = { a: 1 }; for (const key in dead) console.log(dead[key]); }
function nested() { const object = { bar: 2 }; for (const key in object) console.log(object[key]); }
nested();
