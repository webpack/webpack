// A map built with `insert`, and the lists in it grown with `push`.
use std::collections::HashMap;

fn main() {
    for _ in 0..3 {
        let used_in_runtime = [("main", 1), ("worker", 1), ("legacy", 2)];
        let map: HashMap<i32, Vec<&str>> = HashMap::new();
        for (runtime, used) in used_in_runtime {
            if let Some(list) = map.get(&used) {
                list.push(runtime);
            } else {
                map.insert(used, vec![runtime]);
            }
        }
    }
}
