// "value moved here, in previous iteration of loop".
struct Options {
    size: i32,
}

fn consume(options: Options) -> i32 {
    options.size
}

fn main() {
    let options = Options { size: 1 };
    for _ in 0..3 {
        consume(options);
    }
}
