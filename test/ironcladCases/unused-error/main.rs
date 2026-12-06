// An unused `Result` is a warning (`unused_must_use`), not an error: the
// program compiles. `let _ =` ignores one on purpose.

fn load() -> Result<i32, String> {
    Ok(1)
}

fn main() {
    load();
    let _ = load();
    if let Err(err) = load() {
        panic!("{}", err);
    }
}
