// Giving a moved binding a value again makes it usable.
struct Options {
    size: i32,
}

fn grow(mut options: Options) -> Options {
    options.size += 1;
    options
}

fn main() {
    let mut options = Options { size: 1 };
    options = grow(options);
    let _ = options.size;
}
