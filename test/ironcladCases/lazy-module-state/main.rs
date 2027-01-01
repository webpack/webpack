// A `static` is built before it is used, and written by nothing after.
const fn classes() -> [u8; 128] {
    let mut table = [0; 128];
    let mut code = 65;
    while code < 91 {
        table[code] = 1;
        code += 1;
    }
    table
}

static CLASSES: [u8; 128] = classes();

fn mark(code: usize) {
    CLASSES[code] = 2;
}

fn main() {
    assert_eq!(CLASSES[65], 1);
    mark(66);
}
