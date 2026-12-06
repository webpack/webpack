// A field of another instance is read through `&Point` freely; assigning it
// through that shared reference is E0594.

struct Point {
    x: i32,
}

impl Point {
    fn same(&self, other: &Point) -> bool {
        self.x == other.x
    }

    fn move_onto(&self, other: &Point) {
        other.x = self.x;
    }
}

fn main() {
    let a = Point { x: 1 };
    let b = Point { x: 1 };
    a.same(&b);
    a.move_onto(&b);
}
