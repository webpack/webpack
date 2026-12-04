## tokenizes: tokens

```
name[0,5] ([5,6] )[6,7] ;[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: CallExpression[0,7]
      callee: Identifier[0,5] name="other"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
other();
```
