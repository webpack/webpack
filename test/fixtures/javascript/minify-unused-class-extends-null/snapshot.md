## tokenizes: tokens

```
([0,1] class[1,6] extends[7,14] null[15,19] {[20,21] }[21,22] )[22,23] ;[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExpressionStatement[0,24]
    expression: ClassExpression[1,22]
      superClass: Literal[15,19] raw="null"
      body: ClassBody[20,22]
```

## prints {"mode":"beautify"}: code

```
(class extends(null){});
```

## prints {"mode":"copy"}: code

```
(class extends null {});

```
