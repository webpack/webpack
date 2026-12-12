## tokenizes: tokens

```
([0,1] +/-[1,2] num[2,3] )[3,4] **[5,7] num[8,9] ;[9,10] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: BinaryExpression[0,9] operator="**"
      left: UnaryExpression[1,3] prefix operator="-"
        argument: Literal[2,3] value=5 raw="5"
      right: Literal[8,9] value=6 raw="6"
```

## prints {"mode":"beautify"}: code

```
(-5) ** 6;
```

## prints {"mode":"minify"}: code

```
(-5)**6;
```

## prints {"mode":"copy"}: code

```
(-5) ** 6;

```
