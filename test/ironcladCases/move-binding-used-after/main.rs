// "use of moved value": reading `a` after `let b = a;`.
struct Options {
    mode: String,
}

fn main() {
    for _ in 0..3 {
        let options = Options { mode: "production".to_string() };
        let normalized = options;
        let _ = &normalized.mode;
        let _ = &options.mode;
        let _ = (options,);
    }
}
