## tokenizes: tokens

```
name[0,6] .[6,7] name[7,13] ([13,14] ...[14,17] [[17,18] {[18,19] }[19,20] ][20,21] )[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: CallExpression[0,22]
      callee: MemberExpression[0,13]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,13] name="create"
      arguments: SpreadElement[14,21]
        argument: ArrayExpression[17,21]
          elements: ObjectExpression[18,20]
```

## prints {"mode":"beautify"}: code

```
Object.create(...[ {} ]);
```

## prints {"mode":"minify"}: code

```
Object.create(...[{}]);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Object.create({});
```
