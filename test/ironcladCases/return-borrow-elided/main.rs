// With one borrowed input, the output borrows from it.
struct Item {
    id: i32,
}

fn first(items: &[Item]) -> &Item {
    &items[0]
}

fn main() {
    for i in 0..3 {
        let _ = first(&[Item { id: i }]).id;
    }
}
