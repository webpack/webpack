// A `let` without a value: a read before it is assigned is E0381.
// What is given another value is `let mut`, as JavaScript's `let` says by itself.

fn kind(flag: bool) -> &'static str {
    let name;
    if flag {
        name = "on";
    } else {
        name = "off";
    }
    name
}

fn pick(flag: bool) -> i32 {
    let value;
    if flag {
        value = 1;
    }
    value
}

fn count() -> i32 {
    let total: i32;
    total += 1;
    total
}

fn twice() -> i32 {
    let mut result;
    result = 1;
    result = 2;
    result
}

fn lazy() -> i32 {
    let mut cached: Option<i32> = None;
    if cached.is_none() {
        cached = Some(3);
    }
    cached.unwrap()
}

struct Entry {
    trace: Option<String>,
}

fn traced(flag: bool) -> Option<String> {
    let mut trace: Option<String> = None;
    if flag {
        trace = Some(String::from("here"));
    }
    Entry { trace }.trace
}

fn main() {
    kind(true);
    kind(false);
    pick(true);
    pick(false);
    count();
    twice();
    lazy();
    traced(true);
    traced(false);
}
