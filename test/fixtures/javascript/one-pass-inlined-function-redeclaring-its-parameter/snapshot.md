## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,11] ;[11,12] function[13,21] name[22,27] ([27,28] )[28,29] {[30,31] function[33,41] name[42,48] ([48,49] )[49,50] {[51,52] function[55,63] name[64,69] ([69,70] name[70,71] )[71,72] {[73,74] function[78,86] name[87,91] ([91,92] )[92,93] {[94,95] }[95,96] var[100,103] name[104,105] =[106,107] name[108,112] ([112,113] )[113,114] ;[114,115] function[119,127] name[128,132] ([132,133] )[133,134] {[135,136] }[136,137] var[141,144] name[145,154] =[155,156] name[157,161] ([161,162] ([162,163] num[163,164] ,[164,165] num[166,167] <</>>/>>>[168,170] ([171,172] +/-[172,173] num[173,174] <</>>/>>>[175,177] num[178,179] [[179,180] num[180,181] ][181,182] )[182,183] )[183,184] ,[184,185] regexp[186,189|187,188]=/x/ )[189,190] ;[190,191] }[194,195] var[198,201] name[202,203] =[204,205] name[206,211] ([211,212] )[212,213] ;[213,214] }[216,217] var[219,222] name[223,224] =[225,226] name[227,233] ([233,234] )[234,235] ;[235,236] }[237,238] var[239,242] name[243,244] =[245,246] name[247,252] ([252,253] num[253,254] )[254,255] ;[255,256] name[257,264] .[264,265] name[265,268] ([268,269] name[269,270] )[270,271] ;[271,272] end=273
```

## parses: tree

```
Program[0,273] sourceType="script"
  body[0]: VariableDeclaration[0,12] kind="var"
    declarations: VariableDeclarator[4,11]
      id: Identifier[4,5] name="a"
      init: Literal[8,11] value=100 raw="100"
  body[1]: FunctionDeclaration[13,238]
    id: Identifier[22,27] name="outer"
    body: BlockStatement[30,238]
      body[0]: FunctionDeclaration[33,217]
        id: Identifier[42,48] name="middle"
        body: BlockStatement[51,217]
          body[0]: FunctionDeclaration[55,195]
            id: Identifier[64,69] name="inner"
            params: Identifier[70,71] name="a"
            body: BlockStatement[73,195]
              body[0]: FunctionDeclaration[78,96]
                id: Identifier[87,91] name="none"
                body: BlockStatement[94,96]
              body[1]: VariableDeclaration[100,115] kind="var"
                declarations: VariableDeclarator[104,114]
                  id: Identifier[104,105] name="a"
                  init: CallExpression[108,114]
                    callee: Identifier[108,112] name="none"
              body[2]: FunctionDeclaration[119,137]
                id: Identifier[128,132] name="take"
                body: BlockStatement[135,137]
              body[3]: VariableDeclaration[141,191] kind="var"
                declarations: VariableDeclarator[145,190]
                  id: Identifier[145,154] name="arguments"
                  init: CallExpression[157,190]
                    callee: Identifier[157,161] name="take"
                    arguments[0]: SequenceExpression[163,183]
                      expressions[0]: Literal[163,164] value=0 raw="0"
                      expressions[1]: BinaryExpression[166,183] operator="<<"
                        left: Literal[166,167] value=0 raw="0"
                        right: BinaryExpression[172,182] operator="<<"
                          left: UnaryExpression[172,174] prefix operator="-"
                            argument: Literal[173,174] value=1 raw="1"
                          right: MemberExpression[178,182] computed
                            object: Literal[178,179] value=0 raw="0"
                            property: Literal[180,181] value=1 raw="1"
                    arguments[1]: Literal[186,189] raw="/x/"
          body[1]: VariableDeclaration[198,214] kind="var"
            declarations: VariableDeclarator[202,213]
              id: Identifier[202,203] name="u"
              init: CallExpression[206,213]
                callee: Identifier[206,211] name="inner"
      body[1]: VariableDeclaration[219,236] kind="var"
        declarations: VariableDeclarator[223,235]
          id: Identifier[223,224] name="v"
          init: CallExpression[227,235]
            callee: Identifier[227,233] name="middle"
  body[2]: VariableDeclaration[239,256] kind="var"
    declarations: VariableDeclarator[243,255]
      id: Identifier[243,244] name="w"
      init: CallExpression[247,255]
        callee: Identifier[247,252] name="outer"
        arguments: Literal[253,254] value=0 raw="0"
  body[3]: ExpressionStatement[257,272]
    expression: CallExpression[257,271]
      callee: MemberExpression[257,268]
        object: Identifier[257,264] name="console"
        property: Identifier[265,268] name="log"
      arguments: Identifier[269,270] name="a"
```

## prints {"mode":"beautify"}: code

```
throws: Binding arguments in strict mode (8:7)
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var a=100;function outer(){var a=void 0;0<<(-1<<(0)[1])}var w=outer();console.log(a);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var a=100;function outer(){var n=void 0;0<<(-1<<(0)[1])}var w=outer();console.log(a);
```
