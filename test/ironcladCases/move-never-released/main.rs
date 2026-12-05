// A value moved into an owner that never lets go: no error in safe Rust.
struct Child {
    id: i32,
}

struct Owner {
    children: Vec<Child>,
    closed: bool,
}

fn main() {
    let mut owner = Owner { children: Vec::new(), closed: false };
    for i in 0..3 {
        owner.children.push(Child { id: i });
    }
    owner.closed = true;
}
