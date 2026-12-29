class Animal { constructor(name) { this.name = name; } get upper() { return this.name.toUpperCase(); } set upper(v) { this.name = v; } speak() { return this.name + " speaks"; } static create(...args) { return new this(...args); } ["comp" + 1]() { return 1; } toString() { return "animal"; } }
class Dog extends Animal { constructor(name) { super(name || "dog"); this.kind = new.target === Dog; } speak() { return super.speak() + "!"; } static create() { const made = super.create("made"); return made; } }
const dog = new Dog(); console.log(dog.speak(), dog.upper, dog.kind, Dog.create().name, dog.comp1(), String(dog), dog instanceof Animal, Object.keys(dog).join());
class Errors extends Error { constructor(m) { super(m); this.extra = 1; } } const error = new Errors("m"); console.log(error instanceof Errors, error.message, error.extra);
class Odd extends Animal { constructor() { return Object.create(null); } } console.log(new Odd().name); try { Animal(); console.log("called"); } catch (e) { console.log(e instanceof TypeError); }
const Named = class Inner { self() { return Inner === Named; } }; console.log(new Named().self());
