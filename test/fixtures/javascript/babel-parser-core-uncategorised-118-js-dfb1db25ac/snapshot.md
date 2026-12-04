## tokenizes: tokens

```
([0,1] name[5,8] )[10,11] ([11,12] )[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: CallExpression[0,13]
      callee: Identifier[5,8] name="foo"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
foo();
```
