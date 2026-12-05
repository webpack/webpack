// A closure borrowing a local cannot outlive its function (E0373); a `move`
// closure owns its copy, and one passed to `map` ends with the call.
fn make(n: i32) -> impl Fn() -> i32 {
    let x = n + 1;
    || x
}

fn make_moved(n: i32) -> impl Fn() -> i32 {
    let y = n + 1;
    move || y
}

fn shift(list: &[i32], offset: i32) -> Vec<i32> {
    list.iter().map(|item| item + offset).collect()
}

fn main() {
    for i in 0..3 {
        make(i)();
        make_moved(i)();
        shift(&[i], 1);
    }
}
