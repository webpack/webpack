// Reads through `&`, and a `&mut self` method through `&mut`.
struct Counter {
    count: i32,
}

impl Counter {
    fn count(&self) -> i32 {
        self.count
    }

    fn used(&self) -> bool {
        self.count > 0
    }

    fn increment(&mut self) {
        self.count += 1;
    }
}

fn read(counter: &Counter) -> i32 {
    counter.count() + if counter.used() { 1 } else { 0 }
}

fn bump(counter: &mut Counter) {
    counter.increment();
}

fn main() {
    for _ in 0..3 {
        let mut counter = Counter { count: 0 };
        bump(&mut counter);
        assert_eq!(read(&counter), 2);
    }
}
