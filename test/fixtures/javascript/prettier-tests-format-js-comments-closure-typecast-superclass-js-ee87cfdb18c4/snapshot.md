## tokenizes: tokens

```
class[0,5] name[6,9] extends[10,17] comment[18,39|20,37|18,20]/* ([40,41] name[41,44] )[44,45] {[46,47] }[47,48] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: ClassDeclaration[0,48]
    id: Identifier[6,9] name="Foo"
    superClass: Identifier[41,44] name="Bar"
    body: ClassBody[46,48]
```

## prints {"mode":"beautify"}: code

```
class Foo extends Bar {}
```

## prints {"mode":"minify"}: code

```
class Foo extends Bar{}
```

## prints {"mode":"copy"}: code

```
class Foo extends /** @type {string} */ (Bar) {}

```
