// `let mut` that nothing needed `mut` for is a warning (`unused_mut`): the
// program compiles.

fn main() {
    let mut kept: Vec<i32> = Vec::new();
    let mut filled = Vec::new();
    filled.push(1);
    let mut count = 0;
    count += 1;
    let mut read = vec![1];
    let _ = read.iter().position(|&x| x == 1);
    let _ = kept.len();
    let _ = count;
}
