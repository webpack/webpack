function local(a,b,c) { if(a) return a; if(b) return b; return c; }
function boolean(a,b,c) { if(!a) return false; if(b) return false; return c; }
function abrupt(a,b,c) { if(a) throw a; if(b) throw b; throw c; }
var a=0,b=1,c=2;
function globalChain() { if(a) return a; if(b) return b; return c; }
function middleElse() { if(a) return a; if(b) c=b; else c=0; return c; }
console.log(local(0,1,2),local(1,0,2),boolean(0,1,2),boolean(1,0,2),globalChain(),middleElse());
try { abrupt(0,0,3); } catch(error) { console.log(error); }
