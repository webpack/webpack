// "hidden type captures lifetime that does not appear in bounds".
struct Item {
    id: i32,
}

fn reader(item: &Item) -> impl Fn() -> i32 {
    move || item.id
}

fn named_reader<'a>(item: &'a Item) -> impl Fn() -> i32 + 'a {
    move || item.id
}

fn main() {
    for i in 0..3 {
        let item = Item { id: i };
        reader(&item)();
        named_reader(&item)();
    }
}
