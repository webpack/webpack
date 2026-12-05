// A method's output borrows from `self`: "lifetime may not live long enough", which has no code.
struct Item {
    id: i32,
}

struct Chooser {
    count: i32,
}

impl Chooser {
    fn choose(&self, item: &Item) -> &Item {
        item
    }
}

fn main() {
    let chooser = Chooser { count: 0 };
    for i in 0..3 {
        let _ = (chooser.choose(&Item { id: i }).id, chooser.count);
    }
}
