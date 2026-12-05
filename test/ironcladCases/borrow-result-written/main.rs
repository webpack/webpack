// Writing to what a live result borrows from.
struct Item {
    id: i32,
}

struct Items {
    list: Vec<Item>,
}

fn first(items: &Items) -> &Item {
    &items.list[0]
}

fn main() {
    let mut items = Items { list: vec![Item { id: 1 }] };
    let item = first(&items);
    items.list.push(Item { id: 2 });
    items.list = Vec::new();
    let _ = item.id;
}
