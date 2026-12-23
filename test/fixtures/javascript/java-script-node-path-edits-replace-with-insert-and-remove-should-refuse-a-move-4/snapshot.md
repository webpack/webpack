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

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["CallExpression"],"exit":false,"at":[{"type":"CallExpression","do":"insert","args":[{"Field":"arguments"},999]}]}}: visits

```
CallExpression[0,3] !insert: javascript syntax: 999 is no node
```
