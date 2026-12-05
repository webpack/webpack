// What `get` hands back is still borrowed, so writing to it counts.
use std::collections::HashMap;

struct Module {
    built: bool,
}

fn mark_built(modules: &HashMap<String, Module>) {
    modules.get("entry").unwrap().built = true;
}

fn main() {
    for _ in 0..3 {
        mark_built(&HashMap::from([("entry".to_string(), Module { built: false })]));
    }
}
