// "cannot borrow `*counter` as mutable, as it is behind a `&` reference".
struct Counter {
    count: i32,
}

impl Counter {
    fn increment(&mut self) {
        self.count += 1;
    }
}

fn bump(counter: &Counter) {
    counter.increment();
}

fn main() {
    for _ in 0..3 {
        bump(&Counter { count: 0 });
    }
}
