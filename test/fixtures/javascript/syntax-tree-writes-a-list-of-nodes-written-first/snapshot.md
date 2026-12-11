## tokenizes: tokens

```
[[0,1] name[1,2] ,[2,3] name[4,5] ][5,6] end=6
```

## parses: tree

```
Program[0,6] sourceType="module"
  body: ExpressionStatement[0,6]
    expression: ArrayExpression[0,6]
      elements[0]: Identifier[1,2] name="a"
      elements[1]: Identifier[4,5] name="b"
```

## prints {"mode":"beautify"}: code

```
[a, b];
```

## prints {"mode":"minify"}: code

```
[a,b];
```

## prints {"mode":"copy"}: code

```
[a, b]
```
