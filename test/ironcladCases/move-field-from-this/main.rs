// "cannot move out of `self.graph` which is behind a shared reference".
struct Graph {
    modules: Vec<i32>,
}

struct Compilation {
    graph: Graph,
}

impl Compilation {
    fn seal(&self) -> usize {
        let graph = self.graph;
        graph.modules.len()
    }
}

fn main() {
    let compilation = Compilation { graph: Graph { modules: Vec::new() } };
    compilation.seal();
    compilation.seal();
}
