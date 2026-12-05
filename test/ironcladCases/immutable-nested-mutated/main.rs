// What is reached through an immutable binding is immutable too.
struct Output {
    path: String,
}

struct Options {
    output: Output,
}

fn main() {
    for i in 0..3 {
        let options = Options { output: Output { path: format!("/dist-{i}/") } };
        options.output.path = options.output.path[..options.output.path.len() - 1].to_string();
    }
}
