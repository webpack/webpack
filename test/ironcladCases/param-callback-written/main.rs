// A callback's parameter is a binding too: written only when it says `mut` or `&mut`.
#[derive(Clone)]
struct Item {
    seen: bool,
}

fn main() {
    for _ in 0..3 {
        let mut items = vec![Item { seen: false }, Item { seen: false }];
        items.clone().into_iter().for_each(|item| item.seen = true);
        items.iter_mut().for_each(|item: &mut Item| item.seen = false);
    }
}
