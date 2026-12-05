// A borrower passes on by value what it was only lent.
struct Child {
    id: i32,
}

fn adopt(children: &mut Vec<Child>, child: Child) {
    children.push(child);
}

fn inspect(children: &mut Vec<Child>, child: &Child) {
    adopt(children, *child);
}

fn main() {
    let mut children = Vec::new();
    for i in 0..3 {
        inspect(&mut children, &Child { id: i });
    }
    children.clear();
}
