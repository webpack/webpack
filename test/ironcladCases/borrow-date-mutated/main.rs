// Every `Date` setter writes; the getters do not.
struct Date {
    year: i32,
}

impl Date {
    fn full_year(&self) -> i32 {
        self.year
    }

    fn set_full_year(&mut self, year: i32) {
        self.year = year;
    }
}

fn next_year(date: &Date) -> i32 {
    date.set_full_year(date.full_year() + 1);
    date.full_year()
}

fn main() {
    for _ in 0..3 {
        next_year(&Date { year: 1970 });
    }
}
