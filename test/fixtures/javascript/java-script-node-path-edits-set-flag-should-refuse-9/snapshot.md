## tokenizes: tokens

```
!/~[0,1] name[1,2] ;[2,3] end=3
```

## parses: tree

```
Program[0,3] sourceType="module"
  body: ExpressionStatement[0,3]
    expression: UnaryExpression[0,2] prefix operator="!"
      argument: Identifier[1,2] name="a"
```

## prints {"mode":"beautify"}: code

```
!a;
```

## prints {"mode":"minify","sourceType":"module","format":{"ecma":2020},"visit":{"types":["UnaryExpression"],"exit":false,"at":[{"type":"UnaryExpression","do":"setFlag","args":[{"Flag":"prefix"},false]}]}}: visits

```
UnaryExpression[0,2] !setFlag: javascript syntax: an UnaryExpression's prefix cannot be cleared: a unary operator is always a prefix
```
