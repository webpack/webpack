## tokenizes: tokens

```
name[0,1] =[2,3] ([4,5] name[5,6] ,[6,7] name[8,9] )[9,10] ;[10,11] name[12,13] =[14,15] ([16,17] name[17,18] )[18,19] ;[19,20] name[21,22] =[23,24] ([25,26] ([26,27] name[27,28] )[28,29] )[29,30] ;[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body[0]: ExpressionStatement[0,11]
    expression: AssignmentExpression[0,10] operator="="
      left: Identifier[0,1] name="x"
      right: SequenceExpression[5,9]
        expressions[0]: Identifier[5,6] name="a"
        expressions[1]: Identifier[8,9] name="b"
  body[1]: ExpressionStatement[12,20]
    expression: AssignmentExpression[12,19] operator="="
      left: Identifier[12,13] name="x"
      right: Identifier[17,18] name="a"
  body[2]: ExpressionStatement[21,31]
    expression: AssignmentExpression[21,30] operator="="
      left: Identifier[21,22] name="x"
      right: Identifier[27,28] name="a"
```

## prints {"mode":"beautify"}: code

```
x = (a, b);
x = a;
x = a;
```

## prints {"mode":"minify"}: code

```
x=(a,b);x=a;x=a;
```

## prints {"mode":"copy"}: code

```
x = (a, b); x = (a); x = ((a));
```
