var log = [];
// A class a `const` makes, extended by a later statement.
const Made = class {
	name() {
		return "made";
	}
};
class FromMade extends Made {}
log.push(new FromMade().name());
// Made and extended in one statement, by a declarator before.
var First = class {
		name() {
			return "first";
		}
	},
	Second = class extends First {};
log.push(new Second().name());
// A name a statement declares twice, read by its first declarator alone.
var twice = 0,
	twice = 1;
log.push(twice);
// A class exported where it is made.
export class Exported {
	name() {
		return "exported";
	}
}
class FromExported extends Exported {}
log.push(new FromExported().name());
console.log(log.join(","));
