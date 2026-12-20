## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[14,22] name[25,28] ;[28,29] }[30,31] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ClassDeclaration[0,31]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,31]
      body[0]: PropertyDefinition[14,22]
        key: Identifier[14,22] name="accessor"
      body[1]: PropertyDefinition[25,29]
        key: Identifier[25,28] name="bar"
```

## prints {"mode":"beautify"}: code

```
class Foo {
  accessor;
  bar;
}
```

## prints {"mode":"minify"}: code

```
class Foo{accessor;bar}
```

## prints {"mode":"copy"}: code

```
class Foo {
  accessor
  bar;
}

```
