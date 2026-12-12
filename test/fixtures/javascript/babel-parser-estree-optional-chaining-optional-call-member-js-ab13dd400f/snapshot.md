## tokenizes: tokens

```
([0,1] name[1,4] ?.[4,6] ([6,7] )[7,8] )[8,9] .[9,10] name[10,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: MemberExpression[0,13]
      object: ChainExpression[1,8]
        expression: CallExpression[1,8] optional
          callee: Identifier[1,4] name="foo"
      property: Identifier[10,13] name="bar"
```

## prints {"mode":"beautify"}: code

```
(foo?.()).bar;
```

## prints {"mode":"copy"}: code

```
(foo?.()).bar

```
