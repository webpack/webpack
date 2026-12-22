{ function foo(a, b = 0) {} }
{ let foo = function(a, b = 0) {}; }
{ let foo = (a, b = 0) => {}; }
{ let a; function foo(b = a) {} }
{ let a; let foo = function(b = a) {}; }
{ let a; let foo = (b = a) => {}; }
{ const a = 0; function foo(b = a) {} }
{ const a = 0; let foo = function(b = a) {}; }
{ const a = 0; let foo = (b = a) => {}; }
{ let a; function foo(b = a.c) {} }
{ let a; let foo = function(b = a.c) {}; }
{ let a; let foo = (b = a.c) => {}; }
{ let a; function foo(b = function() { return a; }) {} }
{ let a; let foo = function(b = function() { return a; }) {}; }
{ let a; let foo = (b = function() { return a; }) => {}; }
{ let a; function foo(b = a) { let a; } }
{ let a; let foo = function(b = a) { let a; }; }
{ let a; let foo = (b = a) => { let a; }; }
{ let a; function foo(b = a, a) { } }
{ let a; let foo = function(b = a, a) { }; }
{ let a; let foo = (b = a, a) => { }; }
{ let a; function foo(b = function(){ a }) { let a; } }
{ let a; let foo = function(b = function(){ a }) { let a; }; }
{ let a; let foo = (b = function(){ a }) => { let a; }; }
