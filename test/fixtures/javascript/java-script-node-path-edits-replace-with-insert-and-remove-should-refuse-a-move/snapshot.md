## tokenizes: tokens

```
name[0,1] ([1,2] name[2,3] ([3,4] name[4,5] )[5,6] )[6,7] ;[7,8] name[8,9] ([9,10] )[10,11] ;[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body[0]: ExpressionStatement[0,8]
    expression: CallExpression[0,7]
      callee: Identifier[0,1] name="f"
      arguments: CallExpression[2,6]
        callee: Identifier[2,3] name="g"
        arguments: Identifier[4,5] name="a"
  body[1]: ExpressionStatement[8,12]
    expression: CallExpression[8,11]
      callee: Identifier[8,9] name="h"
```

## prints {"mode":"beautify"}: code

```
f(g(a));
h();
```

## prints {"mode":"minify"}: code

```
f(g(a));h();
```

## prints {"mode":"copy"}: code

```
f(g(a));h();
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"a","do":"insert","args":[{"Field":"arguments"},{"node":"ancestor:0"},{"node":"ancestor:3 body:1 expression"}]}]}}: code

```
f(g(a));h();
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["Identifier"],"exit":false,"at":[{"type":"Identifier","name":"a","do":"insert","args":[{"Field":"arguments"},{"node":"ancestor:0"},{"node":"ancestor:3 body:1 expression"}]}]}}: visits

```
Identifier[0,1]
Identifier[2,3]
Identifier[4,5] !insert: javascript syntax: the walk is inside the CallExpression, which cannot move until it leaves it
Identifier[8,9]
```
