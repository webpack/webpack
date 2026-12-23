## tokenizes: tokens

```
name[0,1] ([1,2] )[2,3] ;[3,4] end=4
```

## parses: tree

```
Program[0,4] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: CallExpression[0,3]
      callee: Identifier[0,1] name="f"
```

## prints {"mode":"beautify"}: code

```
f();
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["CallExpression"],"exit":false,"at":[{"type":"CallExpression","do":"remove","args":[0]}]}}: visits

```
CallExpression[0,3] !remove: javascript syntax: 0 is no node
```
