## tokenizes: tokens

```
[[0,1] {[1,2] name[2,11] :[11,12] name[13,14] ,[14,15] name[16,25] :[25,26] name[27,28] }[28,29] ][29,30] .[30,31] name[31,32] =[33,34] num[35,36] ;[36,37] [[38,39] {[39,40] name[40,49] :[49,50] name[51,52] ,[52,53] name[54,63] :[63,64] name[65,66] }[66,67] [[67,68] num[68,69] ][69,70] ][70,71] =[72,73] name[74,75] ;[75,76] [[77,78] {[78,79] name[79,88] :[88,89] name[90,91] ,[91,92] name[93,102] :[102,103] name[104,105] }[105,106] ][106,107] .[107,108] name[108,109] _=[110,113] num[114,115] ;[115,116] end=117
```

## parses: tree

```
Program[0,117] sourceType="module"
  body[0]: ExpressionStatement[0,37]
    expression: AssignmentExpression[0,36] operator="="
      left: MemberExpression[0,32]
        object: ArrayExpression[0,30]
          elements: ObjectExpression[1,29]
            properties[0]: Property[2,14] kind="init"
              key: Identifier[2,11] name="__proto__"
              value: Identifier[13,14] name="a"
            properties[1]: Property[16,28] kind="init"
              key: Identifier[16,25] name="__proto__"
              value: Identifier[27,28] name="b"
        property: Identifier[31,32] name="x"
      right: Literal[35,36] value=0 raw="0"
  body[1]: ExpressionStatement[38,76]
    expression: AssignmentExpression[38,75] operator="="
      left: ArrayPattern[38,71]
        elements: MemberExpression[39,70] computed
          object: ObjectExpression[39,67]
            properties[0]: Property[40,52] kind="init"
              key: Identifier[40,49] name="__proto__"
              value: Identifier[51,52] name="a"
            properties[1]: Property[54,66] kind="init"
              key: Identifier[54,63] name="__proto__"
              value: Identifier[65,66] name="b"
          property: Literal[68,69] value=0 raw="0"
      right: Identifier[74,75] name="c"
  body[2]: ExpressionStatement[77,116]
    expression: AssignmentExpression[77,115] operator="??="
      left: MemberExpression[77,109]
        object: ArrayExpression[77,107]
          elements: ObjectExpression[78,106]
            properties[0]: Property[79,91] kind="init"
              key: Identifier[79,88] name="__proto__"
              value: Identifier[90,91] name="a"
            properties[1]: Property[93,105] kind="init"
              key: Identifier[93,102] name="__proto__"
              value: Identifier[104,105] name="b"
        property: Identifier[108,109] name="x"
      right: Literal[114,115] value=0 raw="0"
```

## parses: errors

```
warning[16,25]:duplicate-proto warning[54,63]:duplicate-proto warning[93,102]:duplicate-proto
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Redefinition of __proto__ property (1:16)
```
