// The Rust twin of nested.js: rustc rejects the same writes with the same codes.
#![allow(unused)]

struct Inner {
    size: i32,
}

impl Inner {
    fn bump(&mut self) {
        self.size += 1;
    }
}

struct Outer {
    inner: Inner,
    list: Vec<i32>,
}

fn grow(inner: &mut Inner) {
    inner.size += 1;
}

fn write_nested(b: &Outer) {
    b.inner.size = 1;
}

fn write_nested_item(b: &Outer) {
    b.list[0] = 1;
}

fn call_nested_mut(b: &Outer) {
    b.inner.bump();
}

fn lend_nested(b: &Outer) {
    grow(&mut b.inner);
}

fn own_nested(o: Outer) {
    o.inner.size = 1;
}

fn own_nested_item(o: Outer) {
    o.list[0] = 1;
}

fn own_nested_lend(o: Outer) {
    grow(&mut o.inner);
}

fn all_mut(b: &mut Outer) {
    b.inner.size = 1;
    b.list[0] = 1;
    b.inner.bump();
    grow(&mut b.inner);
}

fn read_nested(b: &Outer) -> i32 {
    b.inner.size + b.list.len() as i32
}

fn main() {}
