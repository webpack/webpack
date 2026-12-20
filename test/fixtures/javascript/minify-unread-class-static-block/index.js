const log = [];
function effect(name) {
	log.push(name);
	return name;
}
function define() {
	class Ordered {
		[effect("key")]() {}
		static value = effect("value");
		static {
			effect("first");
			effect("second");
		}
		static {
			log.length > 0 && effect("guarded");
		}
	}
	class Named {
		static {
			Named.made = effect("named");
		}
	}
	class Own {
		static {
			effect(this.name);
		}
	}
	return Named;
}
console.log(typeof define().made, log.join(","));
