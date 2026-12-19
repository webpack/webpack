// `mut` belongs to the binding, and `static` to the item: `let on_value` is
// immutable whatever its value is.
use std::collections::HashMap;
use std::sync::Mutex;

struct Size {
    size: u32,
}

static COUNTS: Mutex<Option<HashMap<String, u32>>> = Mutex::new(None);

fn main() {
    for i in 0..3 {
        let on_value = Size { size: 0 };
        on_value.size += 1;
        let mut on_declaration = Size { size: 0 };
        on_declaration.size += 1;
        let mut on_cast = Size { size: 0 };
        on_cast.size += 1;
        COUNTS
            .lock()
            .unwrap()
            .get_or_insert_with(HashMap::new)
            .insert(format!("run-{i}"), on_declaration.size + on_cast.size);
    }
}
