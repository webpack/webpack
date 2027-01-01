// rustc checks every path, taken or not.
struct Config {
    mode: String,
}

fn main() {
    for i in 0..3 {
        let config = Config { mode: "development".to_string() };
        let mut retries = 3;
        if i > 10 {
            config.mode = "production".to_string();
            retries = 0;
        }
        let _ = (config.mode, retries);
    }
}
