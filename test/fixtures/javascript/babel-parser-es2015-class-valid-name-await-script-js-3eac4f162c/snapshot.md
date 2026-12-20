## tokenizes: tokens

```
class[0,5] name[6,11] {[12,13] }[13,14] ([15,16] class[16,21] name[22,27] {[28,29] }[29,30] )[30,31] ;[31,32] end=33
```

## parses: tree

```
Program[0,33] sourceType="script"
  body[0]: ClassDeclaration[0,14]
    id: Identifier[6,11] name="await"
    body: ClassBody[12,14]
  body[1]: ExpressionStatement[15,32]
    expression: ClassExpression[16,30]
      id: Identifier[22,27] name="await"
      body: ClassBody[28,30]
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:6)
```
