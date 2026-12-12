## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[14,20] ;[20,21] name[24,30] {[31,32] }[32,33] }[34,35] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ClassDeclaration[0,35]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,35]
      body[0]: PropertyDefinition[14,21]
        key: Identifier[14,20] name="static"
      body[1]: StaticBlock[24,33]
```

## prints {"mode":"beautify"}: code

```
class Foo {
  static;
  static {}
}
```

## prints {"mode":"minify"}: code

```
class Foo{static;static{}}
```

## prints {"mode":"copy"}: code

```
class Foo {
  static;
  static {}
}

```
