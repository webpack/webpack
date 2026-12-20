## tokenizes: tokens

```
name[0,1] =[2,3] typeof[4,10] regexp[11,14|12,13]=/a/ ;[14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: AssignmentExpression[0,14] operator="="
      left: Identifier[0,1] name="x"
      right: UnaryExpression[4,14] prefix operator="typeof"
        argument: Literal[11,14] raw="/a/"
```

## prints {"mode":"beautify"}: code

```
x = typeof /a/;
```

## prints {"mode":"minify"}: code

```
x=typeof/a/;
```
