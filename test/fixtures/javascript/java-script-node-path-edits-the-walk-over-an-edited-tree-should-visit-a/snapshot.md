## tokenizes: tokens

```
name[0,1] ([1,2] name[2,3] )[3,4] ;[4,5] name[5,6] ([6,7] name[7,8] )[8,9] ;[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body[0]: ExpressionStatement[0,5]
    expression: CallExpression[0,4]
      callee: Identifier[0,1] name="f"
      arguments: Identifier[2,3] name="a"
  body[1]: ExpressionStatement[5,10]
    expression: CallExpression[5,9]
      callee: Identifier[5,6] name="g"
      arguments: Identifier[7,8] name="h"
```

## prints {"mode":"beautify"}: code

```
f(a);
g(h);
```

## prints {"mode":"minify"}: code

```
f(a);g(h);
```

## prints {"mode":"copy"}: code

```
f(a);g(h);
```
