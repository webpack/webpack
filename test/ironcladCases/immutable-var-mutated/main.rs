// `var` is a binding like any other: immutable unless it says `mut`.
struct Settings {
    level: String,
}

fn main() {
    for _ in 0..3 {
        let settings = Settings { level: "info".to_string() };
        settings.level = "debug".to_string();
        let mut buffer = Vec::new();
        buffer.push(settings.level);
    }
}
