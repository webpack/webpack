// `let config = …; config.mode = …;`: a binding is immutable unless it says `mut`.
struct Config {
    mode: String,
}

fn main() {
    for _ in 0..3 {
        let config = Config { mode: "development".to_string() };
        config.mode = "production".to_string();
    }
}
