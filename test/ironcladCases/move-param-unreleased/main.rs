// The owner never lets go: no error in safe Rust.
struct Child {
    id: i32,
}

struct Owner {
    children: Vec<Child>,
    closed: bool,
}

fn adopt(owner: &mut Owner, child: Child) {
    owner.children.push(child);
}

fn main() {
    let mut owner = Owner { children: Vec::new(), closed: false };
    for i in 0..3 {
        adopt(&mut owner, Child { id: i });
    }
    owner.closed = true;
}
