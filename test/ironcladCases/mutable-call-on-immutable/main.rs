// A `&mut self` method called through an immutable binding, or from a `&self` one.
struct Chunk {
    id: i32,
}

struct ChunkGroup {
    chunks: Vec<Chunk>,
}

impl ChunkGroup {
    fn new() -> ChunkGroup {
        ChunkGroup { chunks: Vec::new() }
    }

    fn push_chunk(&mut self, chunk: Chunk) {
        self.chunks.push(chunk);
    }

    fn count(&self) -> usize {
        self.chunks.len()
    }

    fn count_after_padding(&self) -> usize {
        self.push_chunk(Chunk { id: -1 });
        self.count()
    }
}

fn main() {
    for i in 0..3 {
        let group = ChunkGroup::new();
        group.push_chunk(Chunk { id: i });
        group.count();
        let mut owned = ChunkGroup::new();
        owned.push_chunk(Chunk { id: i });
        owned.count_after_padding();
    }
}
