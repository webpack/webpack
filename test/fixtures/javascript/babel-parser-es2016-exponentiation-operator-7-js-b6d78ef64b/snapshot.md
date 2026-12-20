## tokenizes: tokens

```
([0,1] num[1,2] **[3,5] +/-[6,7] num[7,8] )[8,9] *[10,11] num[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: BinaryExpression[0,13] operator="*"
      left: BinaryExpression[1,8] operator="**"
        left: Literal[1,2] value=2 raw="2"
        right: UnaryExpression[6,8] prefix operator="-"
          argument: Literal[7,8] value=1 raw="1"
      right: Literal[12,13] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
2 ** -1 * 2;
```

## prints {"mode":"minify"}: code

```
2**-1*2;
```

## prints {"mode":"copy"}: code

```
(2 ** -1) * 2
```
