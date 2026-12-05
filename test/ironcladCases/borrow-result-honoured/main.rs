// Results that borrow nothing, and writes after the last use.
#[derive(Clone)]
struct Item {
    id: i32,
}

fn copy_first(items: &[Item]) -> Item {
    items[0].clone()
}

fn first(items: &[Item]) -> &Item {
    &items[0]
}

fn main() {
    let mut items = vec![Item { id: 1 }];
    let copy = copy_first(&items);
    items.push(Item { id: 2 });
    let _ = copy.id;
    let item = first(&items);
    let _ = item.id;
    items.push(Item { id: 3 });
}
