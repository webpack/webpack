// The owner releases what was moved into it.
struct Child {
    id: i32,
}

fn adopt(children: &mut Vec<Child>, child: Child) {
    children.push(child);
}

fn main() {
    let mut children = Vec::new();
    for i in 0..3 {
        adopt(&mut children, Child { id: i });
    }
    children.clear();
}
