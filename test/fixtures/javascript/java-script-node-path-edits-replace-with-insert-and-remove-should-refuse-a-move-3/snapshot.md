## tokenizes: tokens

```
name[0,1] ([1,2] name[2,3] )[3,4] ;[4,5] name[5,6] ([6,7] )[7,8] ;[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body[0]: ExpressionStatement[0,5]
    expression: CallExpression[0,4]
      callee: Identifier[0,1] name="f"
      arguments: Identifier[2,3] name="a"
  body[1]: ExpressionStatement[5,9]
    expression: CallExpression[5,8]
      callee: Identifier[5,6] name="g"
```

## prints {"mode":"beautify"}: code

```
f(a);
g();
```

## prints {"mode":"minify"}: code

```
f(a);g();
```

## prints {"mode":"copy"}: code

```
f(a);g();
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["CallExpression"],"exit":false,"at":[{"type":"CallExpression","source":"f(a)","do":"insert","args":[{"Field":"arguments"},{"node":"callee"},{"node":"ancestor:1 body:1 expression"}]}]}}: code

```
f(a);g();
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["CallExpression"],"exit":false,"at":[{"type":"CallExpression","source":"f(a)","do":"insert","args":[{"Field":"arguments"},{"node":"callee"},{"node":"ancestor:1 body:1 expression"}]}]}}: visits

```
CallExpression[0,4] !insert: javascript syntax: moving the Identifier would leave a CallExpression's callee empty
CallExpression[5,8]
```
