const log = []; const trace = (name) => (...args) => { log.push(name); const context = args[1]; if (context && context.kind === "method") return function (...own) { return args[0].apply(this, own) + name; }; };
const sealed = (value) => { log.push(typeof value); };
@sealed class Decorated { @trace("m") method(x) { return x; } @trace("f") field = 1; @trace("s") static fixed() { return "s"; } }
const made = new Decorated(); console.log(String(made.method("x")).slice(0, 1), made.field, String(Decorated.fixed()).slice(0, 1), log.join());
