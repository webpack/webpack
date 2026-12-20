## tokenizes: tokens

```
([0,1] class[1,6] extends[7,14] num[15,16] {[17,18] }[18,19] )[19,20] ;[20,21] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: ClassExpression[1,19]
      superClass: Literal[15,16] value=1 raw="1"
      body: ClassBody[17,19]
```

## prints {"mode":"beautify"}: code

```
(class extends(1){});
```

## prints {"mode":"copy"}: code

```
(class extends 1 {});

```
