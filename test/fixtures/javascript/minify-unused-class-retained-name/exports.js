export class NamedClass {
	static #value;
	static { #value in getObject(); }
}
export default class DefaultClass {
	static #value;
	static { #value in getObject(); }
}
