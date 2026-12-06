// `second` has no lifetime, yet is returned as `'a`: E0621.
struct Item {
    id: i32,
}

fn larger<'a>(first: &'a Item, second: &Item) -> &'a Item {
    if first.id > second.id { first } else { second }
}

fn main() {
    for i in 0..3 {
        let a = Item { id: i };
        let b = Item { id: 1 };
        let _id = larger(&a, &b).id;
    }
}
