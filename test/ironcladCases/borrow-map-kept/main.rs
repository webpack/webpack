// A borrowed `Map` is kept past the call.
use std::collections::HashMap;

fn remember<'a>(kept: &mut Vec<&'static HashMap<String, i32>>, lookup: &'a HashMap<String, i32>) {
    kept.push(lookup);
}

fn main() {
    let mut kept = Vec::new();
    for i in 0..3 {
        let lookup = HashMap::from([("i".to_string(), i)]);
        remember(&mut kept, &lookup);
    }
    kept.clear();
}
