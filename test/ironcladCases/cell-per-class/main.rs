// A `RefCell` is one struct's field type: another struct's field of the same
// name is a plain `HashMap`, written through `&self` or an immutable binding
// only with E0596.

use std::cell::RefCell;
use std::collections::HashMap;

struct Memo {
    cache: RefCell<HashMap<String, usize>>,
}

impl Memo {
    fn get(&self, key: &str) -> usize {
        self.cache.borrow_mut().insert(key.to_string(), key.len());
        key.len()
    }
}

struct Plain {
    cache: HashMap<String, usize>,
}

impl Plain {
    fn get(&self, key: &str) -> usize {
        self.cache.insert(key.to_string(), key.len());
        key.len()
    }
}

fn main() {
    let memo = Memo { cache: RefCell::new(HashMap::new()) };
    let plain = Plain { cache: HashMap::new() };
    memo.get("a");
    plain.get("a");
    memo.cache.borrow_mut().insert("b".to_string(), 1);
    plain.cache.insert("b".to_string(), 1);
}
