## tokenizes: tokens

```
name[0,1] ([1,2] name[2,3] ([3,4] name[4,5] )[5,6] )[6,7] ;[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: CallExpression[0,7]
      callee: Identifier[0,1] name="f"
      arguments: CallExpression[2,6]
        callee: Identifier[2,3] name="g"
        arguments: Identifier[4,5] name="a"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
f(g(a));
```
