// `let mut`: the value may be written to.
struct Config {
    mode: String,
}

fn main() {
    for i in 0..3 {
        let mut list = Vec::new();
        list.push(i.to_string());
        let mut config = Config { mode: "development".to_string() };
        config.mode = "production".to_string();
        list = vec![config.mode];
        drop(list);
    }
}
