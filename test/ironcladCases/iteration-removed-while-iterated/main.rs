// Removing from the vector a loop reads: "cannot borrow as mutable because it is also borrowed as immutable".
struct Chunk {
    id: i32,
}

struct ChunkGroup {
    chunks: Vec<Chunk>,
}

impl ChunkGroup {
    fn remove_chunk(&mut self, id: i32) {
        if let Some(index) = self.chunks.iter().position(|chunk| chunk.id == id) {
            self.chunks.remove(index);
        }
    }
}

fn main() {
    let mut group = ChunkGroup { chunks: (0..4).map(|id| Chunk { id }).collect() };
    let chunks = &group.chunks;
    for chunk in chunks {
        group.remove_chunk(chunk.id);
    }
}
