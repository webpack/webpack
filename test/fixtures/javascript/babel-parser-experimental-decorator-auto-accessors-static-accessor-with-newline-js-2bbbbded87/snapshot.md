## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[14,20] name[21,29] name[32,35] ;[35,36] }[37,38] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ClassDeclaration[0,38]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,38]
      body[0]: PropertyDefinition[14,29] static
        key: Identifier[21,29] name="accessor"
      body[1]: PropertyDefinition[32,36]
        key: Identifier[32,35] name="bar"
```

## prints {"mode":"beautify"}: code

```
class Foo {
  static accessor;
  bar;
}
```

## prints {"mode":"minify"}: code

```
class Foo{static accessor;bar}
```

## prints {"mode":"copy"}: code

```
class Foo {
  static accessor
  bar;
}

```
