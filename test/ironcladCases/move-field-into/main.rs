// `Compiler { options }` moves `options` into the field.
struct Options {
    mode: String,
}

struct Compiler {
    options: Options,
}

impl Compiler {
    fn new(options: Options) -> Compiler {
        let compiler = Compiler { options };
        let _ = &options.mode;
        compiler
    }
}

fn main() {
    let _ = Compiler::new(Options { mode: "production".to_string() }).options;
}
