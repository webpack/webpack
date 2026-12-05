// The weak collections have the same writers as their strong ones.
use std::collections::{HashMap, HashSet};

fn fill_cache(cache: &HashMap<usize, i32>, key: usize) {
    cache.insert(key, 1);
}

fn mark_seen(seen: &HashSet<usize>, key: usize) {
    seen.insert(key);
}

fn main() {
    let key = 0;
    for _ in 0..3 {
        fill_cache(&HashMap::new(), key);
        mark_seen(&HashSet::new(), key);
    }
}
