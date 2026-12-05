// The caller keeps its value; the borrower only reads it.
struct Input {
    size: i32,
}

fn measure(input: &Input) -> i32 {
    input.size
}

fn main() {
    let mut owned = Vec::new();
    for i in 0..3 {
        owned.push(Input { size: i });
        measure(&owned[owned.len() - 1]);
    }
}
