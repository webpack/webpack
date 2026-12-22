## tokenizes: tokens

```
with[0,4] ([5,6] name[6,9] )[9,10] name[11,12] ([12,13] )[13,14] ;[14,15] end=16
```

## parses: tree

```
Program[0,16] sourceType="script"
  body: WithStatement[0,15]
    object: Identifier[6,9] name="obj"
    body: ExpressionStatement[11,15]
      expression: CallExpression[11,14]
        callee: Identifier[11,12] name="x"
```

## prints {"mode":"beautify"}: code

```
throws: 'with' in strict mode (1:0)
```

## prints {"mode":"minify","compress":false,"mangle":false,"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"x","do":"setName","args":["y"]}]}}: code

```
with(obj)y();
```

## prints {"mode":"minify","compress":false,"mangle":false,"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"x","do":"setName","args":["y"]}]}}: visits

```
Identifier[6,9]
Identifier[11,12] !setName
```
