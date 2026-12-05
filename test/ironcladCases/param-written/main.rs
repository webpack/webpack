// `fn f(p: T)` may not write `p` unless it is `mut p`.
struct Entry {
    state: String,
    result: Option<i32>,
}

fn reset(entry: Entry) {
    entry.state = "idle".to_string();
    entry.result = None;
}

fn retry(retries: i32) -> i32 {
    retries -= 1;
    retries
}

fn main() {
    for i in 0..3 {
        reset(Entry { state: "done".to_string(), result: Some(i) });
        retry(3);
    }
}
