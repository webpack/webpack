## tokenizes: tokens

```
name[0,1] ;[1,2] +/-[3,4] num[4,5] ,[5,6] name[7,8] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body[0]: ExpressionStatement[0,2]
    expression: Identifier[0,1] name="a"
  body[1]: ExpressionStatement[3,8]
    expression: SequenceExpression[3,8]
      expressions[0]: UnaryExpression[3,5] prefix operator="+"
        argument: Literal[4,5] value=1 raw="1"
      expressions[1]: Identifier[7,8] name="b"
```

## prints {"mode":"beautify"}: code

```
a;
+1, b;
```

## prints {"mode":"minify"}: code

```
a;+1,b;
```

## prints {"mode":"copy"}: code

```
a;
+1, b

```
