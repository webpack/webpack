// A callback lent for the call ends up subscribed for good.
fn notify_once<'a>(bus: &mut Vec<&'static dyn Fn()>, listener: &'a dyn Fn()) {
    bus.push(listener);
    for subscriber in bus.iter() {
        subscriber();
    }
}

fn main() {
    let mut bus: Vec<&'static dyn Fn()> = Vec::new();
    for _ in 0..3 {
        notify_once(&mut bus, &|| {});
    }
    bus.clear();
}
