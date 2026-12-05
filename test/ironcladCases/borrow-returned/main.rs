// What comes back may live as long as the input does.
struct Item {
    id: i32,
}

fn first<'a>(items: &'a [Item]) -> &'a Item {
    &items[0]
}

fn main() {
    let all: Vec<Vec<Item>> = (0..3).map(|id| vec![Item { id }]).collect();
    let mut picked = Vec::new();
    for items in &all {
        picked.push(first(items));
    }
    picked.clear();
}
