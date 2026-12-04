## tokenizes: tokens

```
name[0,3] ?.[3,5] ([5,6] )[6,7] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: ChainExpression[0,7]
      expression: CallExpression[0,7] optional
        callee: Identifier[0,3] name="foo"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
foo?.();
```
