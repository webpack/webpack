// While `update` holds `&mut state`, a callback borrows the same object again.
struct State {
    count: i32,
}

fn describe(state: &State) -> String {
    format!("count {}", state.count)
}

fn update(state: &mut State, report: impl Fn() -> String) -> String {
    state.count += 1;
    report()
}

fn main() {
    for _ in 0..3 {
        let mut state = State { count: 0 };
        update(&mut state, || describe(&state));
    }
}
