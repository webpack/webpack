// A typed array is written both by index and by its methods.
fn zero_first(bytes: &[u8]) {
    bytes[0] = 0;
}

fn clear(bytes: &[u8]) {
    bytes.fill(0);
}

fn main() {
    for _ in 0..3 {
        zero_first(&[1, 2]);
        clear(&[1, 2]);
    }
}
