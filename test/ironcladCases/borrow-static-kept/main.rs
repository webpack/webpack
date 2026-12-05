// A `'static` borrow of a `'static` value may outlive the call.
struct Plugin {
    name: String,
}

fn register(registry: &mut Vec<&'static Plugin>, plugin: &'static Plugin) {
    registry.push(plugin);
}

fn main() {
    let mut registry = Vec::new();
    for i in 0..3 {
        let plugin: &'static Plugin = Box::leak(Box::new(Plugin { name: format!("plugin-{i}") }));
        register(&mut registry, plugin);
    }
}
