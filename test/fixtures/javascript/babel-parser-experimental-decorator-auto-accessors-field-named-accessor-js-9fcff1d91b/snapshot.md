## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[14,22] =[23,24] num[25,28] ;[28,29] }[30,31] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ClassDeclaration[0,31]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,31]
      body: PropertyDefinition[14,29]
        key: Identifier[14,22] name="accessor"
        value: Literal[25,28] value=123 raw="123"
```

## prints {"mode":"beautify"}: code

```
class Foo {
  accessor=123;
}
```

## prints {"mode":"minify"}: code

```
class Foo{accessor=123}
```

## prints {"mode":"copy"}: code

```
class Foo {
  accessor = 123;
}

```
