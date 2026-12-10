## tokenizes: tokens

```
name[0,3] =[4,5] [[6,7] name[7,8] ,[8,9] ,[10,11] name[12,13] ,[13,14] ...[15,18] name[18,19] ][19,20] ;[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: AssignmentExpression[0,20] operator="="
      left: Identifier[0,3] name="arr"
      right: ArrayExpression[6,20]
        elements[0]: Identifier[7,8] name="a"
        elements[1]: null
        elements[2]: Identifier[12,13] name="b"
        elements[3]: SpreadElement[15,19]
          argument: Identifier[18,19] name="c"
```

## prints {"mode":"beautify"}: code

```
arr = [ a, , b, ...c ];
```

## prints {"mode":"minify"}: code

```
arr=[a,,b,...c];
```
