## tokenizes: tokens

```
num[0,1] **[2,4] num[5,6] ;[6,7] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: BinaryExpression[0,6] operator="**"
      left: Literal[0,1] value=3 raw="3"
      right: Literal[5,6] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
3 ** 2;
```

## prints {"mode":"minify"}: code

```
3**2;
```

## prints {"mode":"copy"}: code

```
3 ** 2;

```
