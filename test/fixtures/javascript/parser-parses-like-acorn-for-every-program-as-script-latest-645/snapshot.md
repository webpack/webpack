## tokenizes: tokens

```
name[0,1] =[2,3] !/~[4,5] regexp[5,8|6,7]=/a/ ;[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: AssignmentExpression[0,8] operator="="
      left: Identifier[0,1] name="x"
      right: UnaryExpression[4,8] prefix operator="!"
        argument: Literal[5,8] raw="/a/"
```

## prints {"mode":"beautify"}: code

```
x = !/a/;
```

## prints {"mode":"minify"}: code

```
x=!/a/;
```
