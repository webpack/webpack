// `static mut` may be changed only in `unsafe` (E0133); a `static` behind a
// `Mutex` may be changed safely.
use std::sync::Mutex;

static mut COUNTS: Vec<i32> = Vec::new();
static CACHE: Mutex<Vec<i32>> = Mutex::new(Vec::new());

fn main() {
    for i in 0..3 {
        COUNTS.push(i);
        CACHE.lock().unwrap().push(i);
    }
}
