// Two calls hold `&mut state` at once, the data race the aliasing rule forbids.
struct State {
    count: i32,
}

fn update(state: &mut State) -> &mut State {
    state.count += 1;
    state
}

fn main() {
    for _ in 0..3 {
        let mut state = State { count: 0 };
        let first = update(&mut state);
        let second = update(&mut state);
        first.count += second.count;
    }
}
