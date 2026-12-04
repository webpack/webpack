## tokenizes: tokens

```
[[0,1] ([1,2] [[2,3] name[3,4] ][4,5] )[5,6] =[7,8] num[9,10] ][10,11] =[12,13] num[14,15] ;[15,16] ([17,18] {[18,19] name[20,21] :[21,22] ([23,24] {[24,25] name[26,27] }[28,29] )[29,30] =[31,32] num[33,34] }[35,36] =[37,38] num[39,40] )[40,41] ;[41,42] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body[0]: ExpressionStatement[0,16]
    expression: AssignmentExpression[0,15] operator="="
      left: ArrayPattern[0,11]
        elements: AssignmentPattern[1,10]
          left: ArrayPattern[2,5]
            elements: Identifier[3,4] name="a"
          right: Literal[9,10] value=1 raw="1"
      right: Literal[14,15] value=2 raw="2"
  body[1]: ExpressionStatement[17,42]
    expression: AssignmentExpression[18,40] operator="="
      left: ObjectPattern[18,36]
        properties: Property[20,34] kind="init"
          key: Identifier[20,21] name="x"
          value: AssignmentPattern[23,34]
            left: ObjectPattern[24,29]
              properties: Property[26,27] shorthand kind="init"
                key: Identifier[26,27] name="a"
                value: Identifier[26,27] name="a"
            right: Literal[33,34] value=1 raw="1"
      right: Literal[39,40] value=2 raw="2"
```

## parses: errors

```
warning[1,2]:invalid-lhs warning[23,24]:invalid-lhs
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to rvalue (1:1)
```
