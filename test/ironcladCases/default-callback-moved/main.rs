// A callback taking by value what a borrowed array hands it moves out of a reference.
struct Item {
    id: i32,
}

fn sum(items: &[Item]) -> i32 {
    let mut total = 0;
    items.iter().for_each(|item| {
        let owned: Item = *item;
        total += owned.id;
    });
    total
}

fn main() {
    for i in 0..3 {
        sum(&[Item { id: i }, Item { id: i + 1 }]);
    }
}
