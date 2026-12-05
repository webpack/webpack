// A closure that moves its `FnOnce` callback can itself run only once.
fn run(failed: bool, callback: impl FnOnce(Option<String>)) {
    let final_callback = move |error: Option<String>| callback(error);
    if failed {
        final_callback(Some("compile failed".to_string()));
    }
    final_callback(None);
}

fn main() {
    for i in 0..3 {
        run(i != 1, |_| {});
    }
}
