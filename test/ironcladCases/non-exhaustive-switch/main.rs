// A `match` must cover every value (E0004), whichever module declares the
// type; a `_` arm covers the rest.

enum Kind {
    Module,
    Chunk,
    Asset,
}

mod types {
    pub enum Operation {
        Stat,
        Read,
        Watch,
    }

    pub struct Job {
        pub operation: Operation,
    }
}

use types::{Job, Operation};

enum Mode {
    Read,
    Write,
}

fn weigh(kind: Kind) -> i32 {
    match kind {
        Kind::Module => 1,
        Kind::Chunk => 2,
    }
}

fn flag(mode: Mode) -> &'static str {
    match mode {
        Mode::Read => "r",
        Mode::Write => "w",
    }
}

fn is_code(kind: Kind) -> bool {
    match kind {
        Kind::Asset => false,
        _ => true,
    }
}

fn cost(operation: Operation) -> i32 {
    match operation {
        Operation::Stat => 1,
        Operation::Read => 2,
    }
}

fn reads(job: Job) -> bool {
    match job.operation {
        Operation::Read => true,
        Operation::Watch => false,
    }
}

fn main() {
    weigh(Kind::Module);
    flag(Mode::Read);
    is_code(Kind::Chunk);
    cost(Operation::Stat);
    reads(Job { operation: Operation::Read });
}
