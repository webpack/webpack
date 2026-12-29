function choose(x){return x===0?null:7}globalThis.saved=choose;console.log(choose(0),globalThis.saved(1));delete globalThis.saved;
