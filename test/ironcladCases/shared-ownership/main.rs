// `Rc` clones instead of moving, and its data cannot be assigned (E0594);
// a plain value passed by value moves (E0382).
use std::rc::Rc;

struct Node {
    id: i32,
}

fn adopt(node: Rc<Node>) -> i32 {
    node.id
}

fn adopt_plain(node: Node) -> i32 {
    node.id
}

fn main() {
    for i in 0..3 {
        let node = Rc::new(Node { id: i });
        adopt(Rc::clone(&node));
        let other = Rc::clone(&node);
        let _ = node.id + other.id;
        node.id = 5;
        let mut current = Rc::new(Node { id: i });
        current = Rc::new(Node { id: i + 1 });
        let _ = current.id;
        let plain = Node { id: i };
        adopt_plain(plain);
        let _read = plain.id;
    }
}
