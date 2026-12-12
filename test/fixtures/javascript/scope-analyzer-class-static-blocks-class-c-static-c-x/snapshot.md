## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,16] {[17,18] name[19,20] .[20,21] name[21,22] ;[22,23] }[24,25] }[26,27] end=27
```

## parses: tree

```
Program[0,27] sourceType="module"
  body: ClassDeclaration[0,27]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,27]
      body: StaticBlock[10,25]
        body: ExpressionStatement[19,23]
          expression: MemberExpression[19,22]
            object: Identifier[19,20] name="C"
            property: Identifier[21,22] name="x"
```

## prints {"mode":"beautify"}: code

```
class C {
  static {
    C.x;
  }
}
```

## prints {"mode":"minify"}: code

```
class C{static{C.x}}
```

## prints {"mode":"copy"}: code

```
class C { static { C.x; } }
```
