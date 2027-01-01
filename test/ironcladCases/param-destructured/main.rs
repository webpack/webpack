// Each name a parameter pattern binds is its own binding.
use std::collections::HashMap;

struct Parts {
    list: Vec<i32>,
    cache: HashMap<i32, i32>,
}

fn update(Parts { mut list, mut cache }: Parts) {
    cache.insert(1, 1);
    list.push(1);
}

fn peek(Parts { list, .. }: &Parts) {
    list.push(1);
}

fn main() {
    for _ in 0..3 {
        update(Parts { list: Vec::new(), cache: HashMap::new() });
        peek(&Parts { list: Vec::new(), cache: HashMap::new() });
    }
}
