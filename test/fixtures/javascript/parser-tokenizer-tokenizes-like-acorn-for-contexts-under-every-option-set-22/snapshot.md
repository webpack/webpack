## tokenizes: tokens

```
name[0,1] =[2,3] function[4,12] *[12,13] ([14,15] )[15,16] {[17,18] name[19,24] regexp[25,29|26,28]=/re/ }[30,31] ;[31,32] function[33,41] *[41,42] name[43,44] ([44,45] )[45,46] {[47,48] function[49,57] name[58,59] ([59,60] )[60,61] {[62,63] name[64,69] /[70,71] num[72,73] }[74,75] name[76,81] regexp[82,86|83,85]=/re/ }[87,88] end=88
```

## parses: tree

```
Program[0,88] sourceType="script"
  body[0]: ExpressionStatement[0,32]
    expression: AssignmentExpression[0,31] operator="="
      left: Identifier[0,1] name="x"
      right: FunctionExpression[4,31] generator
        body: BlockStatement[17,31]
          body: ExpressionStatement[19,29]
            expression: YieldExpression[19,29]
              argument: Literal[25,29] raw="/re/"
  body[1]: FunctionDeclaration[33,88] generator
    id: Identifier[43,44] name="g"
    body: BlockStatement[47,88]
      body[0]: FunctionDeclaration[49,75]
        id: Identifier[58,59] name="f"
        body: BlockStatement[62,75]
          body: ExpressionStatement[64,73]
            expression: BinaryExpression[64,73] operator="/"
              left: Identifier[64,69] name="yield"
              right: Literal[72,73] value=2 raw="2"
      body[1]: ExpressionStatement[76,86]
        expression: YieldExpression[76,86]
          argument: Literal[82,86] raw="/re/"
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'yield' is reserved (1:64)
```
