## tokenizes: tokens

```
name[0,3] ([3,4] name[4,7] ,[7,8] name[9,12] )[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: CallExpression[0,13]
      callee: Identifier[0,3] name="foo"
      arguments[0]: Identifier[4,7] name="bar"
      arguments[1]: Identifier[9,12] name="baz"
```

## prints {"mode":"beautify"}: code

```
foo(bar, baz);
```

## prints {"mode":"minify"}: code

```
foo(bar,baz);
```

## prints {"mode":"copy"}: code

```
foo(bar, baz)

```
