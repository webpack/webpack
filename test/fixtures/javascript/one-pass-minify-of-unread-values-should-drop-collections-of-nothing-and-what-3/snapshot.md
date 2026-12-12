## tokenizes: tokens

```
new[0,3] name[4,7] ([7,8] [[8,9] [[9,10] name[10,13] ([13,14] )[14,15] ,[15,16] name[16,19] ([19,20] )[20,21] ][21,22] ][22,23] )[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: ExpressionStatement[0,24]
    expression: NewExpression[0,24]
      callee: Identifier[4,7] name="Map"
      arguments: ArrayExpression[8,23]
        elements: ArrayExpression[9,22]
          elements[0]: CallExpression[10,15]
            callee: Identifier[10,13] name="foo"
          elements[1]: CallExpression[16,21]
            callee: Identifier[16,19] name="bar"
```

## prints {"mode":"beautify"}: code

```
new Map([[foo(), bar()]]);
```

## prints {"mode":"minify"}: code

```
new Map([[foo(),bar()]]);
```

## prints {"mode":"minify","compress":{"builtinsEcma":2015},"mangle":false}: code

```
foo(),bar();
```

## prints {"mode":"copy"}: code

```
new Map([[foo(),bar()]])
```
