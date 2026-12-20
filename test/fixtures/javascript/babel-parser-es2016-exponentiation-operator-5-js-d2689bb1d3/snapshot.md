## tokenizes: tokens

```
num[0,1] **[2,4] ([5,6] num[6,7] **[8,10] num[11,12] )[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: BinaryExpression[0,13] operator="**"
      left: Literal[0,1] value=2 raw="2"
      right: BinaryExpression[6,12] operator="**"
        left: Literal[6,7] value=3 raw="3"
        right: Literal[11,12] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
2 ** (3 ** 2);
```

## prints {"mode":"minify"}: code

```
2**(3**2);
```

## prints {"mode":"copy"}: code

```
2 ** (3 ** 2)
```
