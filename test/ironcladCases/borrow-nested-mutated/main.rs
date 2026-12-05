// A shared borrow is deep: writing to something reached through it counts.
struct Output {
    path: String,
}

struct Config {
    output: Output,
}

fn normalize(config: &Config) {
    config.output.path = config.output.path.trim_end_matches('/').to_string();
}

fn main() {
    for i in 0..3 {
        normalize(&Config { output: Output { path: format!("/dist-{i}/") } });
    }
}
