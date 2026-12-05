// `describe` takes `item` by value, so the caller keeping it is a use after move.
struct Item {
    id: i32,
}

fn describe(item: Item) -> String {
    format!("item {}", item.id)
}

fn main() {
    let mut items = Vec::new();
    for i in 0..3 {
        let item = Item { id: i };
        describe(item);
        items.push(item);
    }
}
