## tokenizes: tokens

```
name[0,6] .[6,7] name[7,13] ([13,14] null[14,18] )[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: CallExpression[0,19]
      callee: MemberExpression[0,13]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,13] name="create"
      arguments: Literal[14,18] raw="null"
```

## prints {"mode":"beautify"}: code

```
Object.create(null);
```

## prints {"mode":"copy"}: code

```
Object.create(null)
```
