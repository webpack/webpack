// Results that borrow nothing, and writes after the last use.
#[derive(Clone)]
struct Item {
    id: i32,
}

fn copy_first(items: &[Item]) -> Item {
    items[0].clone()
}

fn first(items: &[Item]) -> &Item {
    &items[0]
}

struct Linked {
    size: i32,
    next: Option<Box<Linked>>,
}

fn following(link: &Linked) -> Option<&Linked> {
    link.next.as_deref()
}

fn length_of(head: &Linked) -> i32 {
    let mut length = 0;
    let mut at = following(head);
    while let Some(link) = at {
        length += link.size;
        at = following(link);
    }
    length
}

fn refuse(items: &[Item]) -> Result<i32, String> {
    Err(format!("{} items", items.len()))
}

fn consume(items: Vec<Item>) -> usize {
    items.len()
}

fn recovered() -> usize {
    let items = vec![Item { id: 1 }];
    let view = first(&items);
    if refuse(&items).is_err() {
        // Nothing to undo.
    }
    let _ = view.id;
    consume(items)
}

fn main() {
    let mut items = vec![Item { id: 1 }];
    let copy = copy_first(&items);
    items.push(Item { id: 2 });
    let _ = copy.id;
    let item = first(&items);
    let _ = item.id;
    items.push(Item { id: 3 });
    let last = Linked { size: 1, next: None };
    let middle = Linked { size: 1, next: Some(Box::new(last)) };
    let head = Linked { size: 1, next: Some(Box::new(middle)) };
    recovered();
    assert!(length_of(&head) == 2);
}
