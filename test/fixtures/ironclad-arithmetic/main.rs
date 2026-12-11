// The Rust twin of index.js: rustc rejects the same lines, but `300` for a `u8`
// (a lint run once types check), `1` (an `i64` to Rust, not a bigint) and
// `if byte`, which ironclad reads as JavaScript does, `byte != 0`.

fn mixed(count: i32, ratio: f64) -> i32 {
    let _scaled = count * ratio;
    let _half: i32 = count as f64 / 2.0;
    ratio
}

fn converted(count: i32, ratio: f64) -> i32 {
    let scaled = count.wrapping_mul(ratio as i32);
    let half: i32 = count / 2;
    let widened: f64 = count.into();
    let unsigned: u32 = scaled as u32;
    let low: u8 = (scaled & 0xff) as u8;
    half.wrapping_mul(low.into()) + if widened > 0.0 { (unsigned & 1) as i32 } else { 0 }
}

fn literals(mut byte: u8, big: i64, single: f32) {
    let _too_big: u8 = 300;
    let _fraction: u8 = 1.5;
    let next: i64 = big + 1;
    let sum: f32 = single as f64 + single as f64;
    if byte { converted(byte.into(), 1.5); }
    while byte > 0 && next > 0 { byte -= 1; }
    converted(big, (sum + sum).into());
}

fn pick(kind: i32) -> i32 {
    match kind {
        1 => if kind == 1 { 2 } else { 3 },
        1.5 => 4,
        _ => -1,
    }
}

fn main() {
    mixed(1, 1.0);
    literals(1, 1, 1.0);
    pick(1);
}
