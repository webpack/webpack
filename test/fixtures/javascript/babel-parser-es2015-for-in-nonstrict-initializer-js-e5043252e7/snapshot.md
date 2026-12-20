## tokenizes: tokens

```
var[2,5] name[6,13] =[14,15] num[16,17] ;[17,18] var[21,24] name[25,35] =[36,37] num[38,39] ;[39,40] var[43,46] name[47,53] ;[53,54] for[57,60] ([61,62] var[62,65] name[66,67] =[68,69] ([70,71] ++/--[71,73] name[73,80] ,[80,81] +/-[82,83] num[83,84] )[84,85] in[86,88] name[89,95] =[96,97] name[98,99] ,[99,100] {[101,102] name[102,103] :[103,104] num[105,106] ,[106,107] name[108,109] :[109,110] num[111,112] ,[112,113] name[114,115] :[115,116] num[117,118] }[118,119] )[119,120] {[121,122] ++/--[127,129] name[129,139] ;[139,140] }[143,144] end=145
```

## parses: tree

```
Program[0,145] sourceType="script"
  body[0]: VariableDeclaration[2,18] kind="var"
    declarations: VariableDeclarator[6,17]
      id: Identifier[6,13] name="effects"
      init: Literal[16,17] value=0 raw="0"
  body[1]: VariableDeclaration[21,40] kind="var"
    declarations: VariableDeclarator[25,39]
      id: Identifier[25,35] name="iterations"
      init: Literal[38,39] value=0 raw="0"
  body[2]: VariableDeclaration[43,54] kind="var"
    declarations: VariableDeclarator[47,53]
      id: Identifier[47,53] name="stored"
  body[3]: ForInStatement[57,144]
    left: VariableDeclaration[62,85] kind="var"
      declarations: VariableDeclarator[66,85]
        id: Identifier[66,67] name="a"
        init: SequenceExpression[71,84]
          expressions[0]: UpdateExpression[71,80] prefix operator="++"
            argument: Identifier[73,80] name="effects"
          expressions[1]: UnaryExpression[82,84] prefix operator="-"
            argument: Literal[83,84] value=1 raw="1"
    right: SequenceExpression[89,119]
      expressions[0]: AssignmentExpression[89,99] operator="="
        left: Identifier[89,95] name="stored"
        right: Identifier[98,99] name="a"
      expressions[1]: ObjectExpression[101,119]
        properties[0]: Property[102,106] kind="init"
          key: Identifier[102,103] name="a"
          value: Literal[105,106] value=0 raw="0"
        properties[1]: Property[108,112] kind="init"
          key: Identifier[108,109] name="b"
          value: Literal[111,112] value=1 raw="1"
        properties[2]: Property[114,118] kind="init"
          key: Identifier[114,115] name="c"
          value: Literal[117,118] value=2 raw="2"
    body: BlockStatement[121,144]
      body: ExpressionStatement[127,140]
        expression: UpdateExpression[127,139] prefix operator="++"
          argument: Identifier[129,139] name="iterations"
```

## prints {"mode":"beautify"}: code

```
throws: for-in loop variable declaration may not have an initializer (4:7)
```
