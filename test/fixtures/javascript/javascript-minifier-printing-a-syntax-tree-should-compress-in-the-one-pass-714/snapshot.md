## tokenizes: tokens

```
name[0,1] ([1,2] )[2,3] ;[3,4] function[4,12] name[13,14] ([14,15] )[15,16] {[16,17] name[17,18] ([18,19] )[19,20] ;[20,21] ([21,22] function[22,30] ([30,31] )[31,32] {[32,33] name[33,36] name[37,38] =[38,39] name[39,40] ([40,41] )[41,42] ;[42,43] name[43,44] ([44,45] name[45,46] ,[46,47] name[47,48] )[48,49] }[49,50] )[50,51] ([51,52] )[52,53] ;[53,54] return[54,60] num[61,62] }[62,63] for[63,66] ([66,67] ;[67,68] ;[68,69] )[69,70] ([70,71] ([71,72] )[72,73] =>[73,75] {[75,76] name[76,79] name[80,81] =[81,82] name[82,83] ([83,84] )[84,85] ;[85,86] name[86,87] ([87,88] name[88,89] ,[89,90] name[90,91] )[91,92] }[92,93] )[93,94] ([94,95] )[95,96] ;[96,97] name[97,102] function[103,111] name[112,113] ([113,114] )[114,115] {[115,116] ([116,117] function[117,125] ([125,126] )[126,127] {[127,128] name[128,131] name[132,133] =[133,134] name[134,135] ([135,136] )[136,137] ;[137,138] name[138,143] =[143,144] name[144,145] ;[145,146] name[146,147] ([147,148] name[148,149] )[149,150] }[150,151] )[151,152] ([152,153] )[153,154] }[154,155] end=155
```

## parses: tree

```
Program[0,155] sourceType="script"
  body[0]: ExpressionStatement[0,4]
    expression: CallExpression[0,3]
      callee: Identifier[0,1] name="a"
  body[1]: FunctionDeclaration[4,63]
    id: Identifier[13,14] name="k"
    body: BlockStatement[16,63]
      body[0]: ExpressionStatement[17,21]
        expression: CallExpression[17,20]
          callee: Identifier[17,18] name="b"
      body[1]: ExpressionStatement[21,54]
        expression: CallExpression[21,53]
          callee: FunctionExpression[22,50]
            body: BlockStatement[32,50]
              body[0]: VariableDeclaration[33,43] kind="let"
                declarations: VariableDeclarator[37,42]
                  id: Identifier[37,38] name="x"
                  init: CallExpression[39,42]
                    callee: Identifier[39,40] name="f"
              body[1]: ExpressionStatement[43,49]
                expression: CallExpression[43,49]
                  callee: Identifier[43,44] name="g"
                  arguments[0]: Identifier[45,46] name="x"
                  arguments[1]: Identifier[47,48] name="x"
      body[2]: ReturnStatement[54,62]
        argument: Literal[61,62] value=1 raw="1"
  body[2]: ForStatement[63,97]
    body: ExpressionStatement[70,97]
      expression: CallExpression[70,96]
        callee: ArrowFunctionExpression[71,93]
          body: BlockStatement[75,93]
            body[0]: VariableDeclaration[76,86] kind="let"
              declarations: VariableDeclarator[80,85]
                id: Identifier[80,81] name="y"
                init: CallExpression[82,85]
                  callee: Identifier[82,83] name="f"
            body[1]: ExpressionStatement[86,92]
              expression: CallExpression[86,92]
                callee: Identifier[86,87] name="g"
                arguments[0]: Identifier[88,89] name="y"
                arguments[1]: Identifier[90,91] name="y"
  body[3]: FunctionDeclaration[97,155] async
    id: Identifier[112,113] name="q"
    body: BlockStatement[115,155]
      body: ExpressionStatement[116,154]
        expression: CallExpression[116,154]
          callee: FunctionExpression[117,151]
            body: BlockStatement[127,151]
              body[0]: VariableDeclaration[128,138] kind="let"
                declarations: VariableDeclarator[132,137]
                  id: Identifier[132,133] name="x"
                  init: CallExpression[134,137]
                    callee: Identifier[134,135] name="f"
              body[1]: ExpressionStatement[138,146]
                expression: AssignmentExpression[138,145] operator="="
                  left: Identifier[138,143] name="await"
                  right: Identifier[144,145] name="x"
              body[2]: ExpressionStatement[146,150]
                expression: CallExpression[146,150]
                  callee: Identifier[146,147] name="g"
                  arguments: Identifier[148,149] name="x"
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use keyword 'await' outside an async function (1:138)
```

## prints {"mode":"minify","compress":{},"mangle":{"toplevel":false}}: code

```
a();function k(){b();{let n=f();g(n,n)}return 1}for(;;)(()=>{let n=f();g(n,n)})();async function q(){(function(){let n=f();await=n,g(n)})()}
```
