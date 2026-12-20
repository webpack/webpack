## tokenizes: tokens

```
class[0,5] name[6,9] {[10,11] privateId[14,16|15,16]="x" privateId[19,21|20,21]="y" }[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ClassDeclaration[0,23]
    id: Identifier[6,9] name="Foo"
    body: ClassBody[10,23]
      body[0]: PropertyDefinition[14,16]
        key: PrivateIdentifier[14,16] name="x"
      body[1]: PropertyDefinition[19,21]
        key: PrivateIdentifier[19,21] name="y"
```

## prints {"mode":"beautify"}: code

```
class Foo {
  #x;
  #y;
}
```

## prints {"mode":"minify"}: code

```
class Foo{#x;#y}
```

## prints {"mode":"copy"}: code

```
class Foo {
  #x
  #y
}

```
