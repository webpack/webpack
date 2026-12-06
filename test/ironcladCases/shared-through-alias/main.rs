// `Rc`: no owner may change its data, not a parameter it was handed to nor an
// alias: E0594 for an assignment, E0596 for a `&mut self` method. A `RefCell`
// field is changed through any owner.

use std::cell::RefCell;
use std::rc::Rc;

struct Node {
    id: i32,
    seen: RefCell<Vec<i32>>,
    children: Vec<i32>,
}

fn rename(mut node: Rc<Node>) {
    node.id = 1;
}

fn main() {
    let node = Rc::new(Node {
        id: 0,
        seen: RefCell::new(Vec::new()),
        children: Vec::new(),
    });
    rename(Rc::clone(&node));
    let mut alias = Rc::clone(&node);
    alias.children.push(1);
    node.seen.borrow_mut().push(1);
}
