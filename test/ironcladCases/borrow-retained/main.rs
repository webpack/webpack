// The borrower keeps what it was only lent.
struct Input {
    size: i32,
}

fn measure<'a>(remembered: &mut Vec<&'static Input>, input: &'a Input) -> i32 {
    remembered.push(input);
    input.size
}

fn main() {
    let mut remembered = Vec::new();
    for i in 0..3 {
        measure(&mut remembered, &Input { size: i });
    }
    remembered.clear();
}
