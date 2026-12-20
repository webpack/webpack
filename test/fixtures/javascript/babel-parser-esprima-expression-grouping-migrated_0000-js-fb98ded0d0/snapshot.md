## tokenizes: tokens

```
([0,1] num[1,2] )[2,3] +/-[4,5] ([6,7] num[7,8] )[10,11] +/-[12,13] num[14,15] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: BinaryExpression[0,15] operator="+"
      left: BinaryExpression[0,11] operator="+"
        left: Literal[1,2] value=1 raw="1"
        right: Literal[7,8] value=2 raw="2"
      right: Literal[14,15] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
1 + 2 + 3;
```

## prints {"mode":"minify"}: code

```
1+2+3;
```

## prints {"mode":"copy"}: code

```
(1) + (2  ) + 3

```
