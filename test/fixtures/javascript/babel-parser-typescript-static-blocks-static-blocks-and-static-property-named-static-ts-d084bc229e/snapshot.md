## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[14,20] name[21,27] ;[27,28] name[31,37] {[38,39] }[39,40] }[41,42] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: ClassDeclaration[0,42]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,42]
      body[0]: PropertyDefinition[14,28] static
        key: Identifier[21,27] name="static"
      body[1]: StaticBlock[31,40]
```

## prints {"mode":"beautify"}: code

```
class Foo {
  static static;
  static {}
}
```

## prints {"mode":"minify"}: code

```
class Foo{static static;static{}}
```

## prints {"mode":"copy"}: code

```
class Foo {
  static static;
  static {}
}

```
