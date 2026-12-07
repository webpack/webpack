// A collection owns what it keeps: `Vec::push`, `HashMap::insert` and
// `HashSet::insert` move their argument, so using it after is E0382.

use std::collections::{HashMap, HashSet};

#[derive(Hash, PartialEq, Eq)]
struct Item {
    size: i32,
}

struct Block {
    parent: Option<usize>,
}

fn pushed() -> Vec<Block> {
    let mut blocks = Vec::new();
    let mut block = Block { parent: None };
    blocks.push(block);
    block.parent = Some(blocks.len());
    blocks
}

fn mapped() -> i32 {
    let mut by_name = HashMap::new();
    let entry = Item { size: 1 };
    by_name.insert("a", entry);
    entry.size
}

fn added() -> bool {
    let mut seen = HashSet::new();
    let item = Item { size: 1 };
    seen.insert(item);
    seen.contains(&item)
}

fn keyed() -> i32 {
    let mut sizes = HashMap::new();
    let key = Item { size: 1 };
    sizes.insert(&key, 1);
    key.size
}

struct Bag {
    items: Vec<String>,
}

impl Bag {
    fn add(&mut self, item: &Item) {
        self.items.push(item.size.to_string());
    }
}

fn bagged() -> i32 {
    let mut bag = Bag { items: Vec::new() };
    let item = Item { size: 1 };
    bag.add(&item);
    item.size
}

fn main() {
    pushed();
    mapped();
    added();
    keyed();
    bagged();
}
