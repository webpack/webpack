// An impl keeps its trait's signatures (E0053): `&mut self` where the trait
// takes `&self`, or a parameter taken by value where it borrows one.

struct Options {
    minify: bool,
}

trait Source {
    fn text(&self) -> String;
    fn print(&self, options: &Options) -> String;
}

struct RawSource {
    value: String,
}

impl Source for RawSource {
    fn text(&mut self) -> String {
        self.value.push_str("");
        self.value.clone()
    }

    fn print(&self, options: Options) -> String {
        if options.minify {
            self.value.clone()
        } else {
            format!(" {}", self.value)
        }
    }
}

fn main() {
    let mut source = RawSource {
        value: "a".to_string(),
    };
    source.text();
    source.print(&Options { minify: true });
}
