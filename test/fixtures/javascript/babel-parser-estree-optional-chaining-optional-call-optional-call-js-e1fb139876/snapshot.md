## tokenizes: tokens

```
name[0,3] ?.[3,5] ([5,6] )[6,7] ?.[7,9] ([9,10] )[10,11] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: ChainExpression[0,11]
      expression: CallExpression[0,11] optional
        callee: CallExpression[0,7] optional
          callee: Identifier[0,3] name="foo"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
foo?.()?.();
```
