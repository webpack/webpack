interface Foo<> {}
type Bar<> = {}
function f<>() {}
class Empty<> {}
f<>();
class Repeated<const const const T> {}
class Mixed<const in out T> {}
class Alternate<in const out T> {}
class Last<in out const T> {}
