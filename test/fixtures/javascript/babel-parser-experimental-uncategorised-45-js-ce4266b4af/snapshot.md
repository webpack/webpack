## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[12,18] name[19,22] ;[22,23] }[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ClassDeclaration[0,25]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,25]
      body: PropertyDefinition[12,23] static
        key: Identifier[19,22] name="foo"
```

## prints {"mode":"beautify"}: code

```
class Foo {
  static foo;
}
```

## prints {"mode":"minify"}: code

```
class Foo{static foo}
```

## prints {"mode":"copy"}: code

```
class Foo { static foo; }
```
