## tokenizes: tokens

```
new[0,3] name[4,7] [[7,8] name[8,11] ][11,12] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: NewExpression[0,12]
      callee: MemberExpression[4,12] computed
        object: Identifier[4,7] name="foo"
        property: Identifier[8,11] name="bar"
```

## prints {"mode":"beautify"}: code

```
new foo[bar]();
```

## prints {"mode":"copy"}: code

```
new foo[bar]

```

## prints {"mode":"minify"}: code

```
new foo[bar];
```
