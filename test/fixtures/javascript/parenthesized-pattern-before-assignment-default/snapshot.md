## tokenizes: tokens

```
[[0,1] ([1,2] [[2,3] name[3,4] ][4,5] )[5,6] ,[6,7] name[8,9] =[10,11] num[12,13] ][13,14] =[15,16] name[17,18] ;[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: AssignmentExpression[0,18] operator="="
      left: ArrayPattern[0,14]
        elements[0]: ArrayPattern[2,5]
          elements: Identifier[3,4] name="a"
        elements[1]: AssignmentPattern[8,13]
          left: Identifier[8,9] name="b"
          right: Literal[12,13] value=1 raw="1"
      right: Identifier[17,18] name="c"
```

## parses: errors

```
warning[1,2]:invalid-lhs
```

## prints {"mode":"beautify"}: code

```
throws: Assigning to rvalue (1:1)
```
