## tokenizes: tokens

```
name[0,3] ?.[3,5] name[5,8] ?.[8,10] ([10,11] )[11,12] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: ChainExpression[0,12]
      expression: CallExpression[0,12] optional
        callee: MemberExpression[0,8] optional
          object: Identifier[0,3] name="foo"
          property: Identifier[5,8] name="bar"
```

## prints {"mode":"beautify"}: code

```
foo?.bar?.();
```

## prints {"mode":"copy"}: code

```
foo?.bar?.()

```
