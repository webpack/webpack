## tokenizes: tokens

```
+/-[0,1] ([1,2] num[2,3] **[4,6] num[7,8] )[8,9] ;[9,10] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: UnaryExpression[0,9] prefix operator="-"
      argument: BinaryExpression[2,8] operator="**"
        left: Literal[2,3] value=5 raw="5"
        right: Literal[7,8] value=6 raw="6"
```

## prints {"mode":"beautify"}: code

```
-(5 ** 6);
```

## prints {"mode":"minify"}: code

```
-(5**6);
```

## prints {"mode":"copy"}: code

```
-(5 ** 6);

```
