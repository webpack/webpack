// Moves Rust allows: into a binding never read again, out of a reassigned one, and `Copy` values.
struct Node {
    id: i32,
}

fn forward(input: Node) -> i32 {
    let owned = input;
    owned.id
}

fn main() {
    for i in 0..3 {
        let mut current = Node { id: i };
        let previous = current;
        current = Node { id: previous.id + 1 };
        let _ = current.id;
        let count = i;
        let copy = count;
        let log = forward;
        let _ = count + copy + log(Node { id: i }) + forward(Node { id: i });
    }
}
