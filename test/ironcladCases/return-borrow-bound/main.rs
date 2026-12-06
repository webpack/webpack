// `'a` returned as `'b` needs `'a: 'b`; without it, it may not live long enough.
struct Value {
    v: i32,
}

fn unbounded<'a, 'b>(config: &'a Value, options: &'b Value) -> &'b Value {
    if config.v > options.v { config } else { options }
}

fn bounded<'a: 'b, 'b>(config: &'a Value, options: &'b Value) -> &'b Value {
    if config.v > options.v { config } else { options }
}

fn main() {
    for i in 0..3 {
        let a = Value { v: 2 };
        let b = Value { v: i };
        let _x = unbounded(&a, &b).v;
        let _y = bounded(&a, &b).v;
    }
}
