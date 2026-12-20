## tokenizes: tokens

```
num[0,1] **[2,4] +/-[5,6] num[6,7] *[8,9] num[10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: BinaryExpression[0,11] operator="*"
      left: BinaryExpression[0,7] operator="**"
        left: Literal[0,1] value=2 raw="2"
        right: UnaryExpression[5,7] prefix operator="-"
          argument: Literal[6,7] value=1 raw="1"
      right: Literal[10,11] value=2 raw="2"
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
2 ** -1 * 2
```
