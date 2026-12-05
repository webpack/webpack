// `remember` takes `item` by value and its owner never lets go: no error in Rust.
struct Item {
    id: i32,
}

fn remember(remembered: &mut Vec<Item>, item: Item) {
    remembered.push(item);
}

fn main() {
    let mut remembered = Vec::new();
    for i in 0..3 {
        remember(&mut remembered, Item { id: i });
    }
}
