// The borrower keeps what it was lent mutably.
fn fill<'a>(buffers: &mut Vec<&'static mut Vec<i32>>, output: &'a mut Vec<i32>) {
    output.push(1);
    buffers.push(output);
}

fn main() {
    let mut buffers = Vec::new();
    for _ in 0..3 {
        fill(&mut buffers, &mut Vec::new());
    }
    buffers.clear();
}
