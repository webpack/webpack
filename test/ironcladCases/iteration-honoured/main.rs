// Changes collected during the loop and applied after it, a copy iterated, a loop left early.
fn main() {
    let mut chunks = vec![1, 2, 3, 4];
    let mut removed = Vec::new();
    for chunk in &chunks {
        if chunk % 2 == 0 {
            removed.push(*chunk);
        }
    }
    for chunk in &removed {
        let index = chunks.iter().position(|other| other == chunk).unwrap();
        chunks.remove(index);
    }
    for chunk in chunks.clone() {
        chunks.push(chunk);
    }
    for chunk in &chunks {
        if *chunk > 1 {
            break;
        }
    }
    chunks.clear();
}
