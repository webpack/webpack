## tokenizes: tokens

```
new[0,3] name[4,7] ([7,8] [[8,9] name[9,12] ([12,13] )[13,14] ,[14,15] name[15,18] ([18,19] )[19,20] ][20,21] )[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: NewExpression[0,22]
      callee: Identifier[4,7] name="Set"
      arguments: ArrayExpression[8,21]
        elements[0]: CallExpression[9,14]
          callee: Identifier[9,12] name="foo"
        elements[1]: CallExpression[15,20]
          callee: Identifier[15,18] name="bar"
```

## prints {"mode":"beautify"}: code

```
new Set([foo(), bar()]);
```

## prints {"mode":"minify"}: code

```
new Set([foo(),bar()]);
```

## prints {"mode":"minify","compress":{"builtinsEcma":2015},"mangle":false}: code

```
foo(),bar();
```

## prints {"mode":"copy"}: code

```
new Set([foo(),bar()])
```
