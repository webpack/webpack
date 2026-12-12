## tokenizes: tokens

```
+/-[0,1] ([1,2] num[2,4]=1n ||[5,7] num[8,9] )[9,10] ;[10,11] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: UnaryExpression[0,10] prefix operator="+"
      argument: LogicalExpression[2,9] operator="||"
        left: Literal[2,4] value=1n raw="1n"
        right: Literal[8,9] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
+(1n || 2);
```

## prints {"mode":"minify"}: code

```
+(1n||2);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
+1n;
```

## prints {"mode":"copy"}: code

```
+(1n || 2);

```
