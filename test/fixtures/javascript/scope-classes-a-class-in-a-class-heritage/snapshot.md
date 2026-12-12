## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] ([16,17] class[17,22] name[23,24] {[25,26] name[27,33] {[34,35] name[36,37] ;[37,38] }[39,40] }[41,42] )[42,43] {[44,45] }[45,46] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body: ClassDeclaration[0,46]
    id: Identifier[6,7] name="C"
    superClass: ClassExpression[17,42]
      id: Identifier[23,24] name="D"
      body: ClassBody[25,42]
        body: StaticBlock[27,40]
          body: ExpressionStatement[36,38]
            expression: Identifier[36,37] name="E"
    body: ClassBody[44,46]
```

## prints {"mode":"beautify"}: code

```
class C extends class D {
  static {
    E;
  }
} {}
```

## prints {"mode":"minify"}: code

```
class C extends class D{static{E}}{}
```

## prints {"mode":"copy"}: code

```
class C extends (class D { static { E; } }) {}
```
