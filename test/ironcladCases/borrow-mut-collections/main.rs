// A mutable borrow may write to every kind of collection.
use std::collections::{HashMap, HashSet};

fn update(lookup: &mut HashMap<String, i32>, names: &mut HashSet<String>, year: &mut i32) {
    lookup.insert("a".to_string(), 1);
    names.insert("a".to_string());
    *year = 2000;
}

fn main() {
    for _ in 0..3 {
        update(&mut HashMap::new(), &mut HashSet::new(), &mut 1970);
    }
}
