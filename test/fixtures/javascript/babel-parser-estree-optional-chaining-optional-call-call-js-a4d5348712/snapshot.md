## tokenizes: tokens

```
([0,1] name[1,4] ?.[4,6] ([6,7] )[7,8] )[8,9] ([9,10] )[10,11] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: CallExpression[0,11]
      callee: ChainExpression[1,8]
        expression: CallExpression[1,8] optional
          callee: Identifier[1,4] name="foo"
```

## prints {"mode":"beautify"}: code

```
(foo?.())();
```

## prints {"mode":"copy"}: code

```
(foo?.())()

```
