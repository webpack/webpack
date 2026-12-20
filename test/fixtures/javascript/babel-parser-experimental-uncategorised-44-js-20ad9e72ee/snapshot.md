## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] name[12,15] ;[15,16] }[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ClassDeclaration[0,18]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,18]
      body: PropertyDefinition[12,16]
        key: Identifier[12,15] name="foo"
```

## prints {"mode":"beautify"}: code

```
class Foo {
  foo;
}
```

## prints {"mode":"minify"}: code

```
class Foo{foo}
```

## prints {"mode":"copy"}: code

```
class Foo { foo; }
```
