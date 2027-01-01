// `pub` shares a static with other modules; its own still reads it.
pub struct Limits {
    depth: i32,
}

pub static LIMITS: Limits = Limits { depth: 3 };

fn main() {
    if LIMITS.depth != 3 {
        panic!("gone");
    }
}
