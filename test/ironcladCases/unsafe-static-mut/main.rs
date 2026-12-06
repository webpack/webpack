// A `static mut` may be changed in `unsafe`, and is E0133 outside it.
#![allow(static_mut_refs)]

static mut COUNTS: Vec<i32> = Vec::new();

fn record(value: i32) {
    unsafe {
        COUNTS.push(value);
    }
}

fn main() {
    for i in 0..3 {
        record(i);
        COUNTS.push(i);
    }
}
