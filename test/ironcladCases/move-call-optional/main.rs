// `push_chunk` takes `chunk` by value through an `Option`, so the caller may not use it afterwards.
struct Chunk {
    name: String,
}

struct ChunkGroup {
    chunks: Vec<Chunk>,
}

impl ChunkGroup {
    fn push_chunk(&mut self, chunk: Chunk) {
        self.chunks.push(chunk);
    }
}

fn main() {
    let mut group = Some(ChunkGroup { chunks: Vec::new() });
    let chunk = Chunk { name: "main".to_string() };
    if let Some(group) = group.as_mut() {
        group.push_chunk(chunk);
    }
    let _ = &chunk.name;
}
