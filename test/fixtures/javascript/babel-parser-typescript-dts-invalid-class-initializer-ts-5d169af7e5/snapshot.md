## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[14,17] =[18,19] num[20,21] ;[21,22] }[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ClassDeclaration[0,24]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,24]
      body: PropertyDefinition[14,22]
        key: Identifier[14,17] name="foo"
        value: Literal[20,21] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
class Foo {
  foo=3;
}
```

## prints {"mode":"minify"}: code

```
class Foo{foo=3}
```

## prints {"mode":"copy"}: code

```
class Foo {
  foo = 3;
}

```
