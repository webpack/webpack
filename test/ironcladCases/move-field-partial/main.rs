// "use of partially moved value".
struct Resolve {
    alias: Vec<i32>,
}

struct Options {
    resolve: Resolve,
    mode: String,
}

fn main() {
    let options = Options { resolve: Resolve { alias: Vec::new() }, mode: "production".to_string() };
    let resolve = options.resolve;
    let _ = &resolve.alias;
    let _ = &options.mode;
    let _ = &options.resolve.alias;
    let _ = (options,);
}
