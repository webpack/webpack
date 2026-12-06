// A `match` must cover every value (E0004); a `_` arm covers the rest.

enum Kind {
    Module,
    Chunk,
    Asset,
}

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

fn main() {
    weigh(Kind::Module);
    flag(Mode::Read);
    is_code(Kind::Chunk);
}
