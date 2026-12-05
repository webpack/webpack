// `F: FnOnce` may be called at most once.
fn work(failed: bool, done: impl FnOnce(Option<String>)) {
    if failed {
        done(Some("failed".to_string()));
    }
    done(None);
}

fn main() {
    for i in 0..3 {
        work(i == 1, |_| {});
    }
}
