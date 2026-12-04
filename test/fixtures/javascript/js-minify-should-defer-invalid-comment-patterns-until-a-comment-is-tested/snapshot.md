## tokenizes: tokens

```
name[0,3] ([3,4] )[4,5] ;[5,6] end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: CallExpression[0,5]
      callee: Identifier[0,3] name="run"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
run();
```
