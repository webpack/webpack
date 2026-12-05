// "cannot move out of `items` because it is borrowed".
struct Item {
    id: i32,
}

fn first(items: &[Item]) -> &Item {
    &items[0]
}

fn consume(items: Vec<Item>) -> usize {
    items.len()
}

fn main() {
    let items = vec![Item { id: 1 }];
    let item = first(&items);
    consume(items);
    let _ = item.id;
}
