## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[14,20] name[21,24] ;[24,25] name[28,34] {[35,36] }[36,37] }[38,39] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body: ClassDeclaration[0,39]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,39]
      body[0]: PropertyDefinition[14,25] static
        key: Identifier[21,24] name="foo"
      body[1]: StaticBlock[28,37]
```

## prints {"mode":"beautify"}: code

```
class Foo {
  static foo;
  static {}
}
```

## prints {"mode":"minify"}: code

```
class Foo{static foo;static{}}
```

## prints {"mode":"copy"}: code

```
class Foo {
  static foo;
  static {}
}

```
