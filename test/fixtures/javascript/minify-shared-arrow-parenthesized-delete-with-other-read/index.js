let count=0;Object.defineProperty(console,"pick",{get(){return ++count===1}});const f=x=>console.pick?delete (/*! keep */ x):x;console.log(f(2),f(2));
