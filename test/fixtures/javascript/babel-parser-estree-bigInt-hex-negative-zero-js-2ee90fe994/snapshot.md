## tokenizes: tokens

```
+/-[0,1] num[1,5]=0n ;[5,6] end=7
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: UnaryExpression[0,5] prefix operator="-"
      argument: Literal[1,5] value=0n raw="0x0n"
```

## prints {"mode":"beautify"}: code

```
-0x0n;
```

## prints {"mode":"minify"}: code

```
-0n;
```

## prints {"mode":"copy"}: code

```
-0x0n;

```
