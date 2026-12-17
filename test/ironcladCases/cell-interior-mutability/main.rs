// A `RefCell` field may be written through `&self`; a plain one needs `&mut self`.
use std::cell::RefCell;
use std::collections::HashMap;

struct Resolver {
    cache: RefCell<HashMap<String, String>>,
    hits: u32,
}

impl Resolver {
    fn resolve(&mut self, key: &str) -> String {
        if let Some(cached) = self.cache.borrow().get(key) {
            return cached.clone();
        }
        let value = key.to_uppercase();
        self.cache.borrow_mut().insert(key.to_string(), value.clone());
        self.hits += 1;
        value
    }
}

fn main() {
    for i in 0..3 {
        let resolver = Resolver { cache: RefCell::new(HashMap::new()), hits: 0 };
        resolver.resolve(&format!("key-{i}"));
        resolver.cache.borrow_mut().insert("seen".to_string(), "yes".to_string());
    }
}
