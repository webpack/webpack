## tokenizes: tokens

```
([0,1] num[1,2] )[2,3] /[4,5] num[6,7] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: BinaryExpression[0,7] operator="/"
      left: Literal[1,2] value=1 raw="1"
      right: Literal[6,7] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
1 / 2;
```

## prints {"mode":"minify"}: code

```
1/2;
```

## prints {"mode":"copy"}: code

```
(1) / 2
```
