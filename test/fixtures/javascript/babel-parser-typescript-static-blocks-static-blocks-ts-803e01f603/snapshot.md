## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[14,20] {[21,22] }[22,23] }[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ClassDeclaration[0,25]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,25]
      body: StaticBlock[14,23]
```

## prints {"mode":"beautify"}: code

```
class Foo {
  static {}
}
```

## prints {"mode":"minify"}: code

```
class Foo{static{}}
```

## prints {"mode":"copy"}: code

```
class Foo {
  static {}
}

```
