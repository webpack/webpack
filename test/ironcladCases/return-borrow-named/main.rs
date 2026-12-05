// Naming the lifetime says which input the output borrows from.
struct Item {
    id: i32,
}

fn checked<'a>(left: &'a Item, right: &Item) -> &'a Item {
    let _ = right.id;
    left
}

fn main() {
    for i in 0..3 {
        let _ = checked(&Item { id: i }, &Item { id: 1 }).id;
    }
}
