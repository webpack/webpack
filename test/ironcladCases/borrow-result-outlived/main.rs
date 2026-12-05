// "`inner` does not live long enough".
struct Item {
    id: i32,
}

fn first(items: &[Item]) -> &Item {
    &items[0]
}

fn main() {
    let item;
    {
        let inner = vec![Item { id: 3 }];
        item = first(&inner);
    }
    let _ = item.id;
    let _ = (item,);
}
