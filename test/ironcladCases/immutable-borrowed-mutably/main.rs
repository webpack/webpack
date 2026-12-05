// "cannot borrow `stats` as mutable, as it is not declared as mutable".
struct Stats {
    built: i32,
}

fn bump(stats: &mut Stats) {
    stats.built += 1;
}

fn main() {
    for _ in 0..3 {
        let stats = Stats { built: 0 };
        bump(&mut stats);
    }
}
