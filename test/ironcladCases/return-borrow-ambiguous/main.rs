// "missing lifetime specifier": two borrowed inputs, none named.
struct Item {
    id: i32,
}

fn larger(left: &Item, right: &Item) -> &Item {
    if left.id > right.id {
        left
    } else {
        right
    }
}

fn main() {
    for i in 0..3 {
        let _ = larger(&Item { id: i }, &Item { id: 1 }).id;
    }
}
