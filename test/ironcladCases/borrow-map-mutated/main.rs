// `set` writes to a shared borrow.
use std::collections::HashMap;

fn remember(lookup: &HashMap<String, i32>) {
    lookup.insert("seen".to_string(), 1);
}

fn main() {
    for _ in 0..3 {
        remember(&HashMap::new());
    }
}
