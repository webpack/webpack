// A module-level list written to on every call: Rust would need `static mut`.
struct Seen {
    items: Vec<i32>,
    length: usize,
}

static SEEN: Seen = Seen { items: Vec::new(), length: 0 };

fn main() {
    for i in 0..3 {
        SEEN.items.push(i);
    }
    SEEN.length = 0;
}
