## tokenizes: tokens

```
[[0,1] name[1,2] ,[2,3] ,[4,5] name[6,7] ][7,8] =[9,10] name[11,12] ;[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: AssignmentExpression[0,12] operator="="
      left: ArrayPattern[0,8]
        elements[0]: Identifier[1,2] name="a"
        elements[1]: null
        elements[2]: Identifier[6,7] name="b"
      right: Identifier[11,12] name="c"
```

## prints {"mode":"beautify"}: code

```
[a, , b] = c;
```

## prints {"mode":"minify"}: code

```
[a,,b]=c;
```
