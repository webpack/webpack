// Every name a pattern binds is its own binding, as in `let (a, mut b) = …`.
use std::collections::HashMap;

fn main() {
    for i in 0..3 {
        let (list, mut cache): (Vec<i32>, HashMap<i32, i32>) = (Vec::new(), HashMap::new());
        list.push(i);
        cache.insert(i, i);
        let (first, mut second): (Vec<i32>, Vec<i32>) = (Vec::new(), Vec::new());
        first.push(i);
        second.push(i);
        // JavaScript's `let` says by itself that `first` may be another list.
        let first: Vec<i32> = Vec::new();
        drop(first);
        for (items,) in [(Vec::<i32>::new(),)] {
            items.push(i);
        }
        let (mut left, mut right): (Vec<usize>, Vec<i32>) = (Vec::new(), Vec::new());
        right.push(i);
        left.push(right.len());
    }
}
