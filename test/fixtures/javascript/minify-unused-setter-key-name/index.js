const a = {}; a.__proto__ = { set a(v) { console.log('setter'); } }; a.a = 1;
