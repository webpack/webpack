## tokenizes: tokens

```
num[0,1] +/-[2,3] num[4,5] *[6,7] num[8,9] +/-[10,11] num[12,13] ;[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: BinaryExpression[0,13] operator="-"
      left: BinaryExpression[0,9] operator="+"
        left: Literal[0,1] value=1 raw="1"
        right: BinaryExpression[4,9] operator="*"
          left: Literal[4,5] value=2 raw="2"
          right: Literal[8,9] value=3 raw="3"
      right: Literal[12,13] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
1 + 2 * 3 - 4;
```

## prints {"mode":"minify"}: code

```
1+2*3-4;
```
