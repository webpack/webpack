// A mutable borrow may be written to, as long as it is not kept.
fn fill(output: &mut Vec<i32>) {
    output.extend([1, 2, 3]);
}

fn main() {
    for _ in 0..3 {
        fill(&mut Vec::new());
    }
}
