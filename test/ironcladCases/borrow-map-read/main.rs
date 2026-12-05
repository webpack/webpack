// Reading a borrowed `Map` every way there is writes nothing.
use std::collections::HashMap;

struct Value {
    size: usize,
}

fn total(lookup: &HashMap<String, Value>) -> usize {
    let mut sum = lookup.len();
    for (_, value) in lookup {
        sum += value.size;
    }
    for value in lookup.values() {
        sum += value.size;
    }
    lookup.values().for_each(|value| sum += value.size);
    sum + lookup.get("a").map_or(0, |value| value.size)
}

fn main() {
    for i in 0..3 {
        total(&HashMap::from([("a".to_string(), Value { size: i })]));
    }
}
