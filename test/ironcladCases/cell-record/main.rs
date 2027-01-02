use std::cell::{Cell, RefCell};

struct Entry {
    name: String,
    hits: Cell<u32>,
}

struct Page {
    size: u32,
    seen: RefCell<Vec<u32>>,
}

fn read(entry: &Entry) -> &str {
    entry.hits.set(entry.hits.get() + 1);
    &entry.name
}

fn see(page: &Page) {
    page.seen.borrow_mut().push(page.size);
}

fn resize(page: &Page) {
    page.size = 2;
}

fn main() {
    for _ in 0..3 {
        let entry = Entry { name: String::from("a"), hits: Cell::new(0) };
        entry.hits.set(entry.hits.get() + 1);
        read(&entry);
        see(&Page { size: 1, seen: RefCell::new(Vec::new()) });
        resize(&Page { size: 1, seen: RefCell::new(Vec::new()) });
    }
}
