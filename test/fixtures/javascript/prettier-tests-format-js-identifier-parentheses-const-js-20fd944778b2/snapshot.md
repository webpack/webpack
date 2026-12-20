## tokenizes: tokens

```
const[0,5] [[6,7] name[7,8] =[9,10] ([11,12] ([12,13] name[13,16] )[16,17] [[17,18] num[18,19] ][19,20] =[21,22] num[23,24] )[24,25] ][25,26] =[27,28] num[29,30] ;[30,31] end=32
```

## parses: tree

```
Program[0,32] sourceType="script"
  body: VariableDeclaration[0,31] kind="const"
    declarations: VariableDeclarator[6,30]
      id: ArrayPattern[6,26]
        elements: AssignmentPattern[7,25]
          left: Identifier[7,8] name="a"
          right: AssignmentExpression[12,24] operator="="
            left: MemberExpression[12,20] computed
              object: Identifier[13,16] name="let"
              property: Literal[18,19] value=0 raw="0"
            right: Literal[23,24] value=1 raw="1"
      init: Literal[29,30] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:13)
```
