// `let mut b = a;` may write what `a` could not, and `let c = b;` may not write what `b` could.
struct Counter {
    count: i32,
}

fn main() {
    for _ in 0..3 {
        let a = Counter { count: 0 };
        let mut b = a;
        b.count += 1;
        let c = b;
        c.count += 1;
    }
}
