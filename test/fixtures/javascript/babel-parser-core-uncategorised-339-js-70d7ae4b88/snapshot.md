## tokenizes: tokens

```
+/-[0,1] name[1,2] ++/--[2,4] /[5,6] num[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: BinaryExpression[0,8] operator="/"
      left: UnaryExpression[0,4] prefix operator="+"
        argument: UpdateExpression[1,4] operator="++"
          argument: Identifier[1,2] name="x"
      right: Literal[7,8] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
+x++ / 2;
```

## prints {"mode":"minify"}: code

```
+x++/2;
```

## prints {"mode":"copy"}: code

```
+x++ / 2
```
