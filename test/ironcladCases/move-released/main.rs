// A value moved into an owner that releases it.
struct Child {
    id: i32,
}

fn main() {
    let mut children = Vec::new();
    for i in 0..3 {
        children.push(Child { id: i });
    }
    children.clear();
}
