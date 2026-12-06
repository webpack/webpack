// A dropped value cannot be used (E0382).
struct Watcher {
    path: String,
}

impl Watcher {
    fn new(path: &str) -> Self {
        Watcher { path: path.to_string() }
    }

    fn poll(&self) -> &str {
        &self.path
    }
}

impl Drop for Watcher {
    fn drop(&mut self) {}
}

fn main() {
    for _ in 0..3 {
        let watcher = Watcher::new("src");
        drop(watcher);
        watcher.poll();
    }
}
