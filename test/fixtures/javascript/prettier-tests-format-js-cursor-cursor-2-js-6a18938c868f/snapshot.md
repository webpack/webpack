## tokenizes: tokens

```
name[1,4] ([8,9] name[9,12] )[12,13] ;[13,14] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[1,14]
    expression: CallExpression[1,13]
      callee: Identifier[1,4] name="foo"
      arguments: Identifier[9,12] name="bar"
```

## prints {"mode":"beautify"}: code

```
foo(bar);
```

## prints {"mode":"copy"}: code

```

foo    (bar);

```
