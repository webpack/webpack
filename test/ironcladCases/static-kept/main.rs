// `'static` values kept for the whole program.
struct Entry {
    id: i32,
}

fn main() {
    let mut registry: Vec<&'static Entry> = Vec::new();
    for i in 0..3 {
        registry.push(Box::leak(Box::new(Entry { id: i })));
    }
}
