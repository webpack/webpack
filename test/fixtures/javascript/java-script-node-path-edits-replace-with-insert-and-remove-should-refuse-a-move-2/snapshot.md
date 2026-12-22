## tokenizes: tokens

```
name[0,1] ([1,2] name[2,3] ([3,4] name[4,5] )[5,6] )[6,7] ;[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: CallExpression[0,7]
      callee: Identifier[0,1] name="f"
      arguments: CallExpression[2,6]
        callee: Identifier[2,3] name="g"
        arguments: Identifier[4,5] name="a"
```

## prints {"mode":"beautify"}: code

```
f(g(a));
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["CallExpression"],"exit":false,"at":[{"type":"CallExpression","on":"exit","source":"f(g(a))","do":"insert","args":[{"Field":"arguments"},"z",{"node":"arguments"}]}]}}: visits

```
CallExpression[0,7]
CallExpression[2,6]
/CallExpression !insert: javascript syntax: a CallExpression the walk printed already can no longer be edited; edit it before its exit visitors return
```

## prints {"visit":{"types":["CallExpression","Identifier"],"fields":["source"],"at":[{"type":"CallExpression","on":"exit","source":"f(g(a))","do":"insert","args":[{"Field":"arguments"},"late",{"node":"arguments"}]}]}}: visits

```
CallExpression[0,7] source="f(g(a))"
Identifier[0,1] source="f"
/Identifier
CallExpression[2,6] source="g(a)"
Identifier[2,3] source="g"
/Identifier
Identifier[4,5] source="a"
/Identifier
/CallExpression
Identifier[5,5] source=""
/Identifier
/CallExpression !insert
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["CallExpression"],"exit":false,"at":[{"type":"CallExpression","source":"f(g(a))","do":"insert","args":[{"Field":"arguments"},{"node":"self"},{"node":"arguments"}]}]}}: visits

```
CallExpression[0,7] !insert: javascript syntax: a CallExpression cannot be put inside itself
CallExpression[2,6]
```
