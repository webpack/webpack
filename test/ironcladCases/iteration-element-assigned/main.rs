// Writing `sizes[0]` borrows `sizes` mutably through `IndexMut` while the loop holds it.
fn main() {
    let mut sizes = vec![1, 2, 3];
    for size in &sizes {
        sizes[0] = size * 2;
    }
}
