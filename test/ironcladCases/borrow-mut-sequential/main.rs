// One `&mut` after another, never overlapping, and a reborrow by its holder.
struct State {
    count: i32,
}

fn read(state: &State) -> i32 {
    state.count
}

fn bump(state: &mut State) {
    state.count += 1;
}

fn bump_twice(state: &mut State) -> i32 {
    bump(state);
    bump(state);
    read(state)
}

fn main() {
    for _ in 0..3 {
        let mut state = State { count: 0 };
        bump_twice(&mut state);
        bump(&mut state);
    }
}
