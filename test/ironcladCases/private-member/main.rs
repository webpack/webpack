// A member without `pub` is private to its module: a method reached from
// another module is E0624, a field E0616.

mod store {
    pub struct Store {
        items: Vec<i32>,
    }

    impl Store {
        fn add(&mut self, value: i32) {
            self.items.push(value);
        }

        fn create() -> Store {
            Store { items: Vec::new() }
        }
    }

    pub fn size(store: &Store) -> usize {
        store.items.len()
    }

    pub mod count {
        pub fn count(store: &super::Store) -> usize {
            store.items.len()
        }
    }
}

use store::{size, Store};

fn main() {
    let mut store = Store::create();
    store.add(1);
    size(&store);
    store::count::count(&store);
    let _count = store.items.len();
}
