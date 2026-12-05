// A shared borrow is read-only, even though nothing keeps it.
struct Input {
    size: i32,
}

fn grow(input: &Input) -> i32 {
    input.size += 1;
    input.size
}

fn main() {
    for i in 0..3 {
        grow(&Input { size: i });
    }
}
