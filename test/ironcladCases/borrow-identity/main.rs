// A `&T` is the same object to every comparison and lookup.
use std::collections::{HashMap, HashSet};

struct Module {
    id: i32,
}

struct Connection<'a> {
    module: &'a Module,
}

fn recognize(module: &Module, connection: &Connection, seen: &HashSet<i32>, by_module: &HashMap<i32, i32>, order: &[&Module]) -> i32 {
    let mut found = 0;
    if std::ptr::eq(connection.module, module) {
        found += 1;
    }
    if !!std::ptr::eq(connection.module, module) {
        found += 1;
    }
    if std::ptr::eq(connection.module, module) {
        found += 1;
    }
    if seen.contains(&module.id) && by_module.get(&module.id) == Some(&1) {
        found += 1;
    }
    if order.iter().position(|other| std::ptr::eq(*other, module)) == Some(0) {
        found += 1;
    }
    if std::ptr::eq(module, connection.module) {
        found += 1;
    }
    found
}

fn main() {
    let modules: Vec<Module> = (0..3).map(|id| Module { id }).collect();
    let mut seen = HashSet::new();
    let mut by_module = HashMap::new();
    let mut order: Vec<&Module> = Vec::new();
    for module in &modules {
        seen.insert(module.id);
        by_module.insert(module.id, 1);
        order.insert(0, module);
        let found = recognize(module, &Connection { module }, &seen, &by_module, &order);
        assert_eq!(found, 6);
    }
}
