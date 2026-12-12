## tokenizes: tokens

```
[[0,1] ([1,2] name[2,3] )[3,4] ][4,5] =[6,7] name[8,9] ;[9,10] [[11,12] ([12,13] ([13,14] name[14,15] )[15,16] )[16,17] ][17,18] =[19,20] name[21,22] ;[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body[0]: ExpressionStatement[0,10]
    expression: AssignmentExpression[0,9] operator="="
      left: ArrayPattern[0,5]
        elements: Identifier[2,3] name="a"
      right: Identifier[8,9] name="b"
  body[1]: ExpressionStatement[11,23]
    expression: AssignmentExpression[11,22] operator="="
      left: ArrayPattern[11,18]
        elements: Identifier[14,15] name="a"
      right: Identifier[21,22] name="b"
```

## prints {"mode":"beautify"}: code

```
[a] = b;
[a] = b;
```

## prints {"mode":"minify"}: code

```
[a]=b;[a]=b;
```

## prints {"mode":"copy"}: code

```
[(a)] = b; [((a))] = b;
```
