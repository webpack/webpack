## tokenizes: tokens

```
num[0,1] **[2,4] num[5,6] **[7,9] num[10,11] ;[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: BinaryExpression[0,11] operator="**"
      left: Literal[0,1] value=2 raw="2"
      right: BinaryExpression[5,11] operator="**"
        left: Literal[5,6] value=3 raw="3"
        right: Literal[10,11] value=4 raw="4"
```

## prints {"mode":"beautify"}: code

```
2 ** (3 ** 4);
```

## prints {"mode":"minify"}: code

```
2**(3**4);
```

## prints {"mode":"copy"}: code

```
2 ** 3 ** 4;
```
