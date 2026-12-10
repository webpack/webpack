## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] name[16,17] .[17,18] name[18,19] .[19,20] name[20,21] {[22,23] }[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ClassDeclaration[0,24]
    id: Identifier[6,7] name="A"
    superClass: MemberExpression[16,21]
      object: MemberExpression[16,19]
        object: Identifier[16,17] name="a"
        property: Identifier[18,19] name="b"
      property: Identifier[20,21] name="c"
    body: ClassBody[22,24]
```

## prints {"mode":"beautify"}: code

```
class A extends a.b.c {}
```

## prints {"mode":"minify"}: code

```
class A extends a.b.c{}
```
