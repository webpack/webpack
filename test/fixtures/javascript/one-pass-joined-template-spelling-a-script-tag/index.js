var x = String(Math.random() < 2 ? 1 : 0);
console.log(`${x}</` + `script>`, `${x}</scr` + `ipt>`, `${x}</` + "script>");
console.log(`${x}<!-` + `-`, `${x}a` + `b`);
console.log(`</scr${`ipt>${x}`}`, `<!${`--${x}`}`, `a${`b${x}`}c`);
