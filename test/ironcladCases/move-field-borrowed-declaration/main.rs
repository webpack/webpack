// `let b = &self.graph;` declares a reference, so nothing moves.
struct Graph {
    modules: Vec<i32>,
}

struct Compilation {
    graph: Graph,
}

impl Compilation {
    fn seal(&self) -> usize {
        let graph = &self.graph;
        graph.modules.len() + self.graph.modules.len()
    }
}

struct Resolve {
    alias: Vec<i32>,
}

struct Options {
    resolve: Resolve,
}

fn main() {
    Compilation { graph: Graph { modules: Vec::new() } }.seal();
    let options = Options { resolve: Resolve { alias: Vec::new() } };
    let resolve = &options.resolve;
    let _ = &resolve.alias;
    let _ = &options.resolve.alias;
}
