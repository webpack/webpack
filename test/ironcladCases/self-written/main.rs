// A `&mut self` method called through an immutable binding.
struct Chunk {
    id: i32,
}

struct ChunkGroup {
    chunks: Vec<Chunk>,
    size: usize,
}

impl ChunkGroup {
    fn push_chunk(&mut self, chunk: Chunk) {
        self.chunks.push(chunk);
        self.size += 1;
    }

    fn remove_chunks(&mut self, ids: Vec<i32>) {
        ids.iter().for_each(|id| {
            self.chunks = Vec::new();
            let _ = id;
        });
    }

    fn count(&self) -> usize {
        self.chunks.len()
    }
}

fn main() {
    for i in 0..3 {
        let group = ChunkGroup { chunks: Vec::new(), size: 0 };
        group.push_chunk(Chunk { id: i });
        group.remove_chunks(vec![i]);
        group.count();
    }
}
