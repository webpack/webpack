// A `&mut self` method may write `self`.
struct Counter {
    count: i32,
    history: Vec<i32>,
}

impl Counter {
    fn increment(&mut self) {
        self.count += 1;
        self.history.push(self.count);
    }
}

fn main() {
    for _ in 0..3 {
        Counter { count: 0, history: Vec::new() }.increment();
    }
}
