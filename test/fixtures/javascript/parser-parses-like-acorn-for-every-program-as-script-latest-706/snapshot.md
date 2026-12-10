## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,11] }[12,13] ;[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="script"
  body: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,13] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,13]
        properties: Property[6,11] shorthand kind="init"
          key: Identifier[6,11] name="await"
          value: Identifier[6,11] name="await"
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:6)
```
