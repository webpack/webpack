// A borrow ends at its last use and covers only its own path.
struct Group {
    chunks: Vec<i32>,
    size: usize,
}

fn main() {
    let mut group = Group { chunks: vec![1, 2], size: 2 };
    let chunks = &group.chunks;
    group.size += 1;
    let _ = chunks.len();
    group.chunks.push(3);
    let _unused = &group.chunks;
    group.chunks = Vec::new();
    let _ = group.size;
}
