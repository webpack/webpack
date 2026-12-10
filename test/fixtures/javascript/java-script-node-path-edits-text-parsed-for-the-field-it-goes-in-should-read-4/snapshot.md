## tokenizes: tokens

```
[[0,1] name[1,2] ][2,3] ;[3,4] end=4
```

## parses: tree

```
Program[0,4] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: ArrayExpression[0,3]
      elements: Identifier[1,2] name="a"
```

## prints {"mode":"beautify"}: code

```
[ a ];
```

## prints {"mode":"minify"}: code

```
[a];
```
