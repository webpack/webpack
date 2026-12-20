## tokenizes: tokens

```
name[0,3] ?.[3,5] ([5,6] )[6,7] .[7,8] name[8,11] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: ChainExpression[0,11]
      expression: MemberExpression[0,11]
        object: CallExpression[0,7] optional
          callee: Identifier[0,3] name="foo"
        property: Identifier[8,11] name="bar"
```

## prints {"mode":"beautify"}: code

```
foo?.().bar;
```

## prints {"mode":"copy"}: code

```
foo?.().bar

```
