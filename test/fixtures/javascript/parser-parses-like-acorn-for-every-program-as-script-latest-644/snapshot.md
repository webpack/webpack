## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ([5,6] regexp[6,9|7,8]=/a/ ,[9,10] regexp[11,14|12,13]=/b/ )[14,15] ;[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: AssignmentExpression[0,15] operator="="
      left: Identifier[0,1] name="x"
      right: CallExpression[4,15]
        callee: Identifier[4,5] name="f"
        arguments[0]: Literal[6,9] raw="/a/"
        arguments[1]: Literal[11,14] raw="/b/"
```

## prints {"mode":"beautify"}: code

```
x = f(/a/, /b/);
```

## prints {"mode":"minify"}: code

```
x=f(/a/,/b/);
```
