// Assigning a moved path gives it a value again.
struct Resolve {
    alias: Vec<i32>,
}

struct Options {
    resolve: Resolve,
}

fn main() {
    let mut options = Options { resolve: Resolve { alias: Vec::new() } };
    let resolve = options.resolve;
    let _ = &resolve.alias;
    options.resolve = Resolve { alias: Vec::new() };
    let _ = &options.resolve.alias;
    let _ = (options,);
}
