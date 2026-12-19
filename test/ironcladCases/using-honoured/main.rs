// `using` is Rust's `let`: each local is dropped at the end of its block on
// every exit, the last declared first; lending it is fine.
use std::cell::RefCell;

thread_local! {
    static LOG: RefCell<Vec<String>> = RefCell::new(Vec::new());
}

struct Watcher {
    path: String,
}

impl Watcher {
    fn new(path: &str) -> Self {
        Watcher { path: path.to_string() }
    }

    fn poll(&self) -> String {
        self.path.clone()
    }
}

impl Drop for Watcher {
    fn drop(&mut self) {
        LOG.with(|log| log.borrow_mut().push(self.path.clone()));
    }
}

fn inspect(watcher: &Watcher) -> String {
    watcher.poll()
}

fn leave(early: bool) -> String {
    let outer = Watcher::new("outer");
    {
        let inner = Watcher::new("inner");
        if early {
            return inner.poll();
        }
    }
    let last = Watcher::new("last");
    inspect(&last) + &outer.poll()
}

fn fail() -> Result<String, String> {
    let first = Watcher::new("first");
    let second = Watcher::new("second");
    Err(format!("{} {}", first.poll(), second.poll()))
}

fn main() {
    for _ in 0..3 {
        LOG.with(|log| log.borrow_mut().clear());
        leave(true);
        leave(false);
        let _ = fail();
        for path in ["a", "b", "c"] {
            let watcher = Watcher::new(path);
            if path == "b" {
                continue;
            }
            if path == "c" {
                break;
            }
            inspect(&watcher);
        }
        for watcher in [Watcher::new("d")] {
            inspect(&watcher);
        }
        {
            let watcher = Watcher::new("e");
            for _ in 0..2 {
                inspect(&watcher);
            }
        }
        let order = LOG.with(|log| log.borrow().join(" "));
        assert_eq!(order, "inner outer inner last outer second first a b c d e");
    }
}
