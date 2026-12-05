// Inserting into the map or set a loop reads.
use std::collections::{HashMap, HashSet};

fn main() {
    let mut by_name = HashMap::from([("main".to_string(), 1)]);
    for (name, count) in &by_name {
        by_name.insert(format!("{name}-copy"), *count);
        if by_name.len() > 3 {
            break;
        }
    }
    let mut names = HashSet::from(["main".to_string()]);
    for name in &names {
        names.insert(format!("{name}-copy"));
        if names.len() > 3 {
            break;
        }
    }
}
