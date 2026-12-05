// A value said to be `'static` that is freed: "does not live long enough".
struct Config {
    id: i32,
}

fn main() {
    for i in 0..3 {
        let mut value = Config { id: i };
        let config: &'static mut Config = &mut value;
        config.id += 1;
    }
}
