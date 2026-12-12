## tokenizes: tokens

```
num[0,1] +/-[2,3] num[4,5] <</>>/>>>[6,8] ([9,10] num[10,11] )[11,12] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: BinaryExpression[0,12] operator="<<"
      left: BinaryExpression[0,5] operator="+"
        left: Literal[0,1] value=4 raw="4"
        right: Literal[4,5] value=5 raw="5"
      right: Literal[10,11] value=6 raw="6"
```

## prints {"mode":"beautify"}: code

```
4 + 5 << 6;
```

## prints {"mode":"minify"}: code

```
4+5<<6;
```

## prints {"mode":"copy"}: code

```
4 + 5 << (6)

```
