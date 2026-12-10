## tokenizes: tokens

```
new[0,3] name[4,7] ([7,8] [[8,9] num[9,10] ][10,11] )[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: NewExpression[0,12]
      callee: Identifier[4,7] name="Map"
      arguments: ArrayExpression[8,11]
        elements: Literal[9,10] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
new Map([ 1 ]);
```

## prints {"mode":"minify"}: code

```
new Map([1]);
```

## prints {"mode":"minify","compress":{"builtinsEcma":2015},"mangle":false}: code

```
new Map([1]);
```
