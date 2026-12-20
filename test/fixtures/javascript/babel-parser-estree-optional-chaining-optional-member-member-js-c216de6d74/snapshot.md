## tokenizes: tokens

```
([0,1] name[1,4] ?.[4,6] name[6,9] )[9,10] .[10,11] name[11,14] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: MemberExpression[0,14]
      object: ChainExpression[1,9]
        expression: MemberExpression[1,9] optional
          object: Identifier[1,4] name="foo"
          property: Identifier[6,9] name="bar"
      property: Identifier[11,14] name="qux"
```

## prints {"mode":"beautify"}: code

```
(foo?.bar).qux;
```

## prints {"mode":"copy"}: code

```
(foo?.bar).qux

```
