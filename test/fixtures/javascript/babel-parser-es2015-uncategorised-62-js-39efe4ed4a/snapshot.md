## tokenizes: tokens

```
[[0,1] name[1,2] ,[2,3] name[4,5] ][5,6] =[7,8] [[9,10] name[10,11] ,[11,12] name[13,14] ][14,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: AssignmentExpression[0,15] operator="="
      left: ArrayPattern[0,6]
        elements[0]: Identifier[1,2] name="a"
        elements[1]: Identifier[4,5] name="b"
      right: ArrayExpression[9,15]
        elements[0]: Identifier[10,11] name="b"
        elements[1]: Identifier[13,14] name="a"
```

## prints {"mode":"beautify"}: code

```
[a, b] = [b, a];
```

## prints {"mode":"minify"}: code

```
[a,b]=[b,a];
```

## prints {"mode":"copy"}: code

```
[a, b] = [b, a]
```
