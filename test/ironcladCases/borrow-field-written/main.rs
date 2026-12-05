// Assigning a borrowed field, and pushing to it, while the borrow is live.
struct Group {
    chunks: Vec<i32>,
    size: usize,
}

fn main() {
    let mut group = Group { chunks: vec![1, 2], size: 2 };
    let chunks = &group.chunks;
    group.chunks.push(3);
    group.chunks = Vec::new();
    let _ = (chunks.len(), group.size);
}
