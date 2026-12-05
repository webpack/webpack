// Reading, or pushing to, a field while a `&mut` borrow of it is live.
struct Group {
    chunks: Vec<i32>,
    size: usize,
}

fn main() {
    let mut group = Group { chunks: vec![1, 2], size: 2 };
    let chunks = &mut group.chunks;
    let _ = group.chunks.len();
    group.chunks.push(3);
    group.size += 1;
    chunks.push(4);
}
