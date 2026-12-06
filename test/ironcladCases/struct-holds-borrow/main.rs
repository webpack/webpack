// A struct holding `&'a Hooks` borrows `hooks` until its last use.
struct Hooks {
    list: Vec<i32>,
}

struct Parser<'a> {
    hooks: &'a Hooks,
}

impl<'a> Parser<'a> {
    fn new(hooks: &'a Hooks) -> Self {
        Parser { hooks }
    }

    fn count(&self) -> usize {
        self.hooks.list.len()
    }
}

fn main() {
    for i in 0..3 {
        let mut hooks = Hooks { list: vec![i] };
        let parser = Parser::new(&hooks);
        hooks.list.push(i);
        parser.count();
        let later = Parser::new(&hooks);
        later.count();
        hooks.list.push(i);
    }
}
