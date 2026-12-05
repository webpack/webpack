// Reading an immutable value, and copying it into a mutable one, writes nothing to it.
#[derive(Clone)]
struct Config {
    mode: String,
    entries: Vec<String>,
}

fn main() {
    for _ in 0..3 {
        let config = Config { mode: "development".to_string(), entries: vec!["a".to_string(), "b".to_string()] };
        let mut copy = config.clone();
        copy.mode = "production".to_string();
        copy.entries.push("c".to_string());
        let first = &config.entries[0];
        let lengths: Vec<usize> = config.entries.iter().map(|entry| entry.len()).collect();
        let _ = (&config.mode, first, lengths);
    }
}
