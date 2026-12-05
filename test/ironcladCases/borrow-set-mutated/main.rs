// `add` writes to a shared borrow.
use std::collections::HashSet;

fn ensure_main(names: &HashSet<String>) -> bool {
    let had = names.contains("main");
    names.insert("main".to_string());
    had
}

fn main() {
    for _ in 0..3 {
        ensure_main(&HashSet::new());
    }
}
