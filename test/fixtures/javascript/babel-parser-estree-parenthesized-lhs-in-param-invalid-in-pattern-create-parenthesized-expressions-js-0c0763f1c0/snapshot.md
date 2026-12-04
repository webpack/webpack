## tokenizes: tokens

```
([0,1] {[1,2] name[3,4] :[4,5] ([6,7] ([7,8] name[8,9] )[9,10] )[10,11] }[12,13] =[14,15] num[16,17] )[17,18] =>[19,21] {[22,23] }[23,24] ;[24,25] ([26,27] name[27,28] =[29,30] {[31,32] name[33,34] :[34,35] ([36,37] ([37,38] name[38,39] )[39,40] )[40,41] }[42,43] =[44,45] num[46,47] ,[47,48] {[49,50] name[51,52] :[52,53] ([54,55] name[55,56] )[56,57] }[58,59] =[60,61] num[62,63] )[63,64] =>[65,67] {[68,69] }[69,70] ;[70,71] end=72
```

## parses: tree

```
Program[0,72] sourceType="module"
  body[0]: ExpressionStatement[0,25]
    expression: ArrowFunctionExpression[0,24]
      params: AssignmentPattern[1,17]
        left: ObjectPattern[1,13]
          properties: Property[3,11] kind="init"
            key: Identifier[3,4] name="x"
            value: Identifier[8,9] name="a"
        right: Literal[16,17] value=1 raw="1"
      body: BlockStatement[22,24]
  body[1]: ExpressionStatement[26,71]
    expression: ArrowFunctionExpression[26,70]
      params[0]: AssignmentPattern[27,47]
        left: Identifier[27,28] name="x"
        right: AssignmentExpression[31,47] operator="="
          left: ObjectPattern[31,43]
            properties: Property[33,41] kind="init"
              key: Identifier[33,34] name="y"
              value: Identifier[38,39] name="a"
          right: Literal[46,47] value=1 raw="1"
      params[1]: AssignmentPattern[49,63]
        left: ObjectPattern[49,59]
          properties: Property[51,57] kind="init"
            key: Identifier[51,52] name="z"
            value: Identifier[55,56] name="b"
        right: Literal[62,63] value=1 raw="1"
      body: BlockStatement[68,70]
```

## parses: errors

```
warning[6,7]:invalid-parenthesized-assignment warning[54,55]:invalid-parenthesized-assignment
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Parenthesized pattern (1:6)
```
