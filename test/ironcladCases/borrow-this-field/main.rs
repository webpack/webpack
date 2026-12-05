// A `&mut self` method called while `&self.chunks` is live.
struct Chunk {
    id: i32,
}

struct ChunkGroup {
    chunks: Vec<Chunk>,
    size: usize,
}

impl ChunkGroup {
    fn remove_chunk(&mut self, id: i32) {
        if let Some(index) = self.chunks.iter().position(|chunk| chunk.id == id) {
            self.chunks.remove(index);
        }
    }

    fn clear(&mut self) -> usize {
        let chunks = &self.chunks;
        self.remove_chunk(0);
        self.size = 0;
        chunks.len()
    }
}

fn main() {
    for _ in 0..3 {
        let mut group = ChunkGroup { chunks: vec![Chunk { id: 0 }, Chunk { id: 1 }], size: 2 };
        group.clear();
    }
}
