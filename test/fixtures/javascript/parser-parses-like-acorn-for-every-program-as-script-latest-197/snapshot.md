## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,11] name[12,13] }[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ClassDeclaration[0,15]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,15]
      body[0]: PropertyDefinition[10,11]
        key: Identifier[10,11] name="a"
      body[1]: PropertyDefinition[12,13]
        key: Identifier[12,13] name="b"
```

## prints {"mode":"beautify"}: code

```
class A {
  a;
  b;
}
```

## prints {"mode":"minify"}: code

```
class A{a;b}
```

## prints {"mode":"copy"}: code

```
class A { a
b }
```
