// `merge(&mut x, &x)`: the same object, mutably and shared, in one call.
use std::collections::HashMap;

fn merge(target: &mut HashMap<String, i32>, source: &HashMap<String, i32>) {
    for (key, value) in source {
        target.insert(key.clone(), value + 1);
    }
}

fn main() {
    for i in 0..3 {
        let mut options = HashMap::from([("depth".to_string(), i)]);
        merge(&mut options, &options);
    }
}
