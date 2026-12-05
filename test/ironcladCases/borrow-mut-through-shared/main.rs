// A shared borrower passes what it was lent to a function that borrows it mutably.
fn sort_in_place(list: &mut Vec<i32>) {
    list.sort();
}

fn smallest(list: &Vec<i32>) -> i32 {
    sort_in_place(&mut *list);
    list[0]
}

fn main() {
    for _ in 0..3 {
        smallest(&vec![3, 1, 2]);
    }
}
