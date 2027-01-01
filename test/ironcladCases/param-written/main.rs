// `mut p` and `&mut` parameters may be written.
struct Entry {
    state: String,
}

fn reset(mut entry: Entry) -> Entry {
    entry.state = "idle".to_string();
    entry
}

fn grow(list: &mut Vec<i32>) {
    list.push(1);
}

fn retry(mut retries: i32) -> i32 {
    retries -= 1;
    retries
}

fn main() {
    for _ in 0..3 {
        reset(Entry { state: "done".to_string() });
        grow(&mut Vec::new());
        retry(3);
    }
}
