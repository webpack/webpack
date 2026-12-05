// "value moved here, in previous iteration of loop".
struct Shared {
    built: i32,
}

fn main() {
    let shared = Shared { built: 0 };
    for _ in 0..3 {
        let local = shared;
        let _ = local.built;
    }
}
