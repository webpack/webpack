## tokenizes: tokens

```
[[0,1] name[1,2] ,[2,3] ,[4,5] name[6,7] ,[7,8] ...[9,12] name[12,13] ][13,14] =[15,16] name[17,20] ;[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: AssignmentExpression[0,20] operator="="
      left: ArrayPattern[0,14]
        elements[0]: Identifier[1,2] name="a"
        elements[1]: null
        elements[2]: Identifier[6,7] name="b"
        elements[3]: RestElement[9,13]
          argument: Identifier[12,13] name="c"
      right: Identifier[17,20] name="arr"
```

## prints {"mode":"beautify"}: code

```
[a, , b, ...c] = arr;
```

## prints {"mode":"minify"}: code

```
[a,,b,...c]=arr;
```
