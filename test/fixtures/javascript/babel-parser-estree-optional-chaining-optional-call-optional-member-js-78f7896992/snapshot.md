## tokenizes: tokens

```
name[0,3] ?.[3,5] ([5,6] )[6,7] ?.[7,9] name[9,12] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: ChainExpression[0,12]
      expression: MemberExpression[0,12] optional
        object: CallExpression[0,7] optional
          callee: Identifier[0,3] name="foo"
        property: Identifier[9,12] name="bar"
```

## prints {"mode":"beautify"}: code

```
foo?.()?.bar;
```

## prints {"mode":"copy"}: code

```
foo?.()?.bar

```
