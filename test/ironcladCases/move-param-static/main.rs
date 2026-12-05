// A `'static` value moved into a `'static` owner.
struct Plugin {
    name: String,
}

fn install(plugins: &mut Vec<Plugin>, plugin: Plugin) {
    plugins.push(plugin);
}

fn main() {
    let mut plugins = Vec::new();
    for i in 0..3 {
        install(&mut plugins, Plugin { name: format!("plugin-{i}") });
    }
}
