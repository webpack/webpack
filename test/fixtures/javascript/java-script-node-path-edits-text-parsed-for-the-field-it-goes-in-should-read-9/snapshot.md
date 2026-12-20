## tokenizes: tokens

```
[[0,1] name[1,2] ][2,3] =[4,5] name[6,7] ;[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: AssignmentExpression[0,7] operator="="
      left: ArrayPattern[0,3]
        elements: Identifier[1,2] name="a"
      right: Identifier[6,7] name="d"
```

## prints {"mode":"beautify"}: code

```
[a] = d;
```

## prints {"mode":"minify"}: code

```
[a]=d;
```
