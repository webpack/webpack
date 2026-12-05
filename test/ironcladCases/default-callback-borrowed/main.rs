// The fix: the callback says it only borrows what it is handed.
struct Item {
    id: i32,
}

fn sum(items: &[Item]) -> i32 {
    let mut total = 0;
    items.iter().for_each(|item: &Item| total += item.id);
    total
}

fn main() {
    for i in 0..3 {
        sum(&[Item { id: i }, Item { id: i + 1 }]);
    }
}
