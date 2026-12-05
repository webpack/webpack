// A callee that borrows leaves the caller its value.
struct Chunk {
    name: String,
}

fn name_of(chunk: &Chunk) -> &str {
    &chunk.name
}

fn main() {
    let chunk = Chunk { name: "main".to_string() };
    name_of(&chunk);
    let _ = &chunk.name;
}
