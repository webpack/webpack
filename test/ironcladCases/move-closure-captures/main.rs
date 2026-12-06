// `move ||` takes `list`, so using it afterwards is E0382; `count` is `Copy`.
fn keep(n: usize) -> usize {
    let list = vec![n];
    let count = n;
    let read = move || list.len() + count;
    read();
    list.len() + count
}

fn main() {
    for i in 0..3 {
        keep(i);
    }
}
