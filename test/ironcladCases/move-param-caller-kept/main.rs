// The caller keeps what it moved away.
struct Child {
    id: i32,
}

fn adopt(children: &mut Vec<Child>, child: Child) {
    children.push(child);
}

fn main() {
    let mut children = Vec::new();
    let mut still_mine = Vec::new();
    for i in 0..3 {
        let child = Child { id: i };
        adopt(&mut children, child);
        still_mine.push(child);
    }
    children.clear();
}
