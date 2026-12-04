## tokenizes: tokens

```
name[0,1] ([1,2] name[2,3] )[3,4] ;[4,5] end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,5]
    expression: CallExpression[0,4]
      callee: Identifier[0,1] name="a"
      arguments: Identifier[2,3] name="b"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
a(b);
```
