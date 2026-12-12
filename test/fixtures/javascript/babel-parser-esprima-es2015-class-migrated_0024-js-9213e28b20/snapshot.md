## tokenizes: tokens

```
([0,1] class[1,6] extends[7,14] num[15,16] {[16,17] }[17,18] )[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: ClassExpression[1,18]
      superClass: Literal[15,16] value=0 raw="0"
      body: ClassBody[16,18]
```

## prints {"mode":"beautify"}: code

```
(class extends(0){});
```

## prints {"mode":"copy"}: code

```
(class extends 0{})

```
