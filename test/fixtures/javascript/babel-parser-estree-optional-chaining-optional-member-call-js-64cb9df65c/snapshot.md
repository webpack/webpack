## tokenizes: tokens

```
([0,1] name[1,4] ?.[4,6] name[6,9] )[9,10] ([10,11] )[11,12] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: CallExpression[0,12]
      callee: ChainExpression[1,9]
        expression: MemberExpression[1,9] optional
          object: Identifier[1,4] name="foo"
          property: Identifier[6,9] name="bar"
```

## prints {"mode":"beautify"}: code

```
(foo?.bar)();
```

## prints {"mode":"copy"}: code

```
(foo?.bar)()

```
